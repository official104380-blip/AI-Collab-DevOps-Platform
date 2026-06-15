const mongoose = require("mongoose");

const workspaceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

   members: [
  {
    user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
     required: true,
    },

    role: {
      type: String,
      enum: [
        "admin",
        "leader",
        "member",
      ],
      default: "member",
    },
  },
],


    projects: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project",
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "Workspace",
  workspaceSchema
);