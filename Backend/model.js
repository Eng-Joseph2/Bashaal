const mong = require("mongoose");

const IskuulModel = mong.Schema({
  firs_name: {
    type: String,
    required: true,
  },
  Last_name: {
    type: String,
    required: true,
  },
  Adress: {
    type: String,
    required: true,
  },
  Age: {
    type: Number,
    required: true,
  },
  Class_name: {
    type: String,
    required: true,
  },
  Phone_number: {
    type: String,
    required: true,
  },
});

module.exports = mong.model("Students", IskuulModel);
