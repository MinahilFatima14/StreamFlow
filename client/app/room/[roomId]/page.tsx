"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { auth } from "@/src/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { socket } from "@/src/lib/socket";
import Peer, { MediaConnection } from "peerjs";
import type { Room } from "@/src/types/room";
import { Copy, ArrowLeft, Users, Mic, MicOff, Video, VideoOff, PhoneOff, Send } from "lucide-react";


  // Helper component for individual video streams
const VideoTile = ({ stream, muted = false, name }: { stream: MediaStream; muted?: boolean; name?: string }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

   useEffect(() => {
    if (videoRef.current) videoRef.current.srcObject = stream;
  }, [stream]);

  return (
    <div className="relative bg-black rounded-xl overflow-hidden aspect-video border border-gray-700">
      <video ref={videoRef} autoPlay playsInline muted={muted} className="w-full h-full object-cover" />
      <div className="absolute bottom-2 left-2 bg-black/50 px-2 py-1 rounded text-white text-xs">
        {name || "Participant"}
      </div>
    </div>
  );
};


export default function RoomPage() {
  const { roomId } = useParams();
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const peerRef = useRef<Peer | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [room, setRoom] = useState<Room | null>(null);
  const [isHost, setIsHost] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [copied, setCopied] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [message, setMessage] = useState("");
  const [viewers, setViewers] = useState(0);
  const [notifications, setNotifications] = useState<string[]>([]);
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [remoteStreams, setRemoteStreams] = useState<{ peerId: string; stream: MediaStream }[]>([]);


  // Authenticate user and fetch room
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.push("/login");
        return;
      }
      setUser(currentUser);

      try {
        const token = await currentUser.getIdToken();
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/rooms/${roomId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Room not found");
        const data = await res.json();
        setRoom(data);
        setIsHost(data.hostId === currentUser.uid);
        //  initLocalStream();
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [roomId, router]);


  
  // Initialize PeerJS and socket events
  useEffect(() => {
    if (!room) return;

    const peer = new Peer({
      host: "localhost",
      port: 9000,
      path: "/mypeer",
      secure: false,
    });

    peerRef.current = peer;

    peer.on("open", (peerId) => {
      socket.emit("join-room", { roomId, userId: peerId });
    });

    peer.on("call", (call) => {
       console.log("Receiving call from host...");
      if (streamRef.current) call.answer(streamRef.current);
       else call.answer();
      call.on("stream", (remoteStream: MediaStream) => {
        console.log("Connection established! Remote stream received.");
         setIsConnected(true);
        if (videoRef.current) {
          videoRef.current.srcObject = remoteStream;
          videoRef.current.play();
        }
      });
    });

    // Someone joined the room
    socket.on("user-joined", (peerId: string) => {
      if (isHost && streamRef.current && peerRef.current) {
         const call = peerRef.current.call(peerId, streamRef.current);
         call.on('stream', () => {
        console.log("Host is now sending stream to:", peerId);
        setIsConnected(true);
      });
      }
      setNotifications((prev) => [...prev, "Someone joined the room"]);
      setTimeout(() => setNotifications((prev) => prev.slice(1)), 3000);
      setViewers((prev) => prev + 1);
    });

    
    // Someone left (optional: you can implement if backend sends it)
    // socket.on("user-left", () => setViewers(prev => Math.max(prev - 1, 0)));

    // Stream started
    socket.on("stream-started", () => setIsStreaming(true));

    // Stream ended
    socket.on("stream-ended", () => {
  setIsStreaming(false);
  setIsConnected(false);
  if (videoRef.current) videoRef.current.srcObject = null;
});

    // Chat messages
    socket.on("receive-message", (msg) => setMessages((prev) => [...prev, msg]));

    return () => {
      peer.destroy();
      socket.off();
    };
  }, [room, isHost, roomId]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      peerRef.current?.destroy();
      socket.disconnect();
    };
  }, []);

  // Start stream
  const startStream = async () => {
    if (!peerRef.current) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 360, frameRate: 24 },
        audio: true,
      });
      streamRef.current = stream;
      setIsStreaming(true);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.muted = true;
        await videoRef.current.play();
      }

      socket.emit("start-stream", { roomId });
    } catch (err) {
      console.error(err);
    }
  };

  // End stream
  const endStream = () => {
    if (!streamRef.current) return;
    streamRef.current.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setIsStreaming(false);
    socket.emit("end-stream", { roomId });
  };

  // Send chat message
  const sendMessage = () => {
    if (!message.trim()) return;
    const msgData = {
      text: message,
      roomId,
      user: user?.email || "Guest",
      avatar: `https://ui-avatars.com/api/?name=${user?.email || "Guest"}`,
      time: new Date().toLocaleTimeString(),
    };
    socket.emit("send-message", msgData);
    setMessages((prev) => [...prev, msgData]);
    setMessage("");
  };

  const toggleMute = () => {
    if (!streamRef.current) return;
    streamRef.current.getAudioTracks().forEach((track) => (track.enabled = !track.enabled));
    setIsMuted(!isMuted);
  };

  const toggleCamera = () => {
    if (!streamRef.current) return;
    streamRef.current.getVideoTracks().forEach((track) => (track.enabled = !track.enabled));
    setIsCameraOff(!isCameraOff);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}/room/${roomId}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) return <p className="p-6">Loading room...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;
  if (!room) return null;


  return (
    <div className="min-h-[calc(100vh-7vh)] pt-[7vh] bg-gray-50 text-gray-900 px-4">
      
      {/* Visual connection indicator */}
      {isConnected && (
        <div className="fixed top-20 left-4 z-50 bg-green-500 text-white px-3 py-1 rounded-full text-xs animate-pulse">
           Live Connection Active
        </div>
      )}

      
      
      <div className="fixed top-20 right-4 space-y-2 z-50">
        {notifications.map((note, i) => (
          <div
            key={i}
            className="bg-black text-white px-4 py-2 rounded-lg shadow"
          >
            {note}
          </div>
        ))}
      </div>
      <div className="max-w-6xl mx-auto py-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold">
              {room.title || "Streaming Room"}
            </h1>
            <p className="text-sm text-gray-500">ID: {room.roomId}</p>
          </div>

          <div className="flex gap-2">
          <button
  onClick={copyLink}
  className="flex items-center gap-2 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
>
  <Copy size={16} />
  {copied ? "Copied" : "Copy"}
</button>

            <button
              onClick={() => router.push("/dashboard")}
              className="flex items-center gap-1 px-3 py-1 bg-gray-200 rounded-lg text-sm hover:bg-gray-300"
            >
              <ArrowLeft size={16} />
              Back
            </button>

            {/* <div className="flex items-center gap-1 px-3 py-1 bg-gray-200 rounded-lg text-sm">
  <Users size={16} />
  {viewers}
</div> */}

            <button className="flex items-center gap-1 px-3 py-1 bg-gray-200 rounded-lg text-sm hover:bg-gray-300">
              <Users size={16} />
              {viewers}
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Video */}
          <div className="md:col-span-2 bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition relative">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted={!isHost} 
              className="w-full h-[420px] object-cover rounded-xl bg-black"
            />

            {!isStreaming && !isHost && (
              <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                Waiting for host to start stream...
              </div>
            )}
          </div>

          {/* Side Panel */}
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-xl shadow border">
              <p className="text-sm text-gray-500">Status</p>
              <p className="text-lg font-semibold">
                {isStreaming ? "🔴 Live" : "⚪ Offline"}
              </p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow border">
              <p className="text-sm text-gray-500">Your Role</p>
              <p className="text-lg font-semibold">
                {isHost ? "Host" : "Viewer"}
              </p>
            </div>

            {isHost && (
              <div className="bg-white p-4 rounded-xl shadow-sm space-y-2">
                <button
                  onClick={startStream}
                  disabled={isStreaming}
                  className="w-full py-2 rounded-lg bg-indigo-600 text-white disabled:opacity-50"
                >
                  {isStreaming ? "Streaming..." : "Start Stream"}
                </button>

                {isStreaming && (
                  <div className="flex flex-col gap-2">
                    <div className="flex gap-2">
                      <button
                        onClick={toggleMute}
                        className="flex-1 py-2 bg-gray-200 rounded-lg flex items-center justify-center gap-2"
                      >
                        {isMuted ? <MicOff size={16} /> : <Mic size={16} />}
                        {isMuted ? "Unmute" : "Mute"}
                      </button>

                      <button
                        onClick={toggleCamera}
                        className="flex-1 py-2 bg-gray-200 rounded-lg flex items-center justify-center gap-2"
                      >
                        {isCameraOff ? (
                          <Video size={16} />
                        ) : (
                          <VideoOff size={16} />
                        )}
                        {isCameraOff ? "Camera On" : "Camera Off"}
                      </button>
                    </div>

                    <button
                      onClick={endStream}
                      className="w-full py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center gap-2"
                    >
                      <PhoneOff size={16} />
                      End Stream
                    </button>
                  </div>
                )}
              </div>
            )}

            <div className="bg-white p-4 rounded-xl shadow h-[300px] flex flex-col">
              <p className="text-sm text-gray-500 mb-2">Live Chat</p>

              {messages.map((msg, i) => (
                <div key={i} className="flex gap-2 items-start">
                  <img src={msg.avatar} className="w-7 h-7 rounded-full" />

                  <div className="bg-gray-100 px-3 py-2 rounded-lg text-sm">
                    <p className="font-medium text-xs text-gray-600">
                      {msg.user}
                    </p>
                    <p>{msg.text}</p>
                  </div>
                </div>
              ))}

              {/* Input */}
              <div className="flex gap-2 mt-2">
                <input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type message..."
                  className="flex-1 px-2 py-1 border rounded-lg outline-none"
                />
                <button
                  onClick={sendMessage}
                  className="px-3 bg-indigo-600 text-white rounded-lg flex items-center justify-center"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
