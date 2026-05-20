import mongoose, { Schema, models } from "mongoose";

const TrashLogSchema = new Schema(
  {
    className: {
      type: String,
      required: true,
    },
    confidence: {
      type: Number,
      required: true,
    },
    weight: {
      type: Number,
      default: null,
    },
    fillLevel: {
      type: Number,
      default: null,
    },
    imagePath: {
      type: String,
      default: null,
    },
    deviceId: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const TrashLog =
  models.TrashLog || mongoose.model("TrashLog", TrashLogSchema);

export default TrashLog;