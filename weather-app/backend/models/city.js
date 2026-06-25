const mongoose = require("mongoose");

const CitySchema = new mongoose.Schema({
  cityName: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("City", CitySchema);