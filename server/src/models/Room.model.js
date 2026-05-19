const mongoose = require("mongoose");

const RoomSchema = new mongoose.Schema(
  {
    roomId: 
    { type: String, 
      required: true,
       unique: true, 
       index: true 
    },

    title: {
      type: String,
      default: "Untitled Room",
      trim: true,
      maxlength: 100,
    },
    description: 
    { type: String, 
      trim: true, 
      default: "" 
    },
    hostId: 
    { type: String, 
      required: true, 
      index: true 
    },
    status: {
      type: String,
      enum: ["waiting", "live", "ended"],
      default: "waiting",
    },
    thumbnail: 
    { type: String, 
      default: "" 
    },
    maxViewers: 
    { type: Number, 
      default: 0 
    },
    currentViewers: 
    { type: Number, 
      default: 0 
    },
    messages: [
      {
        userId: String,
        userName: String,
        avatar: String,
        text: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Room", RoomSchema);
