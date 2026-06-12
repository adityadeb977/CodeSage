const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
     email: String,
    language: {
      type: String,
      required: true,
    },

    code: {
      type: String,
      required: true,
    },

    score: {
      type: Number,
      required: true,
    },

    bugs: {
      type: String,
      required: true,
    },

    performance: {
      type: String,
      required: true,
    },

    bestPractices: {
      type: String,
      required: true,
    },

    improvements: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Review", reviewSchema);