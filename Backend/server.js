const express = require("express");
const Mongo = require("mongoose");
const cors = require("cors");
const iskulModel = require("./model");

const app = express();
app.use(express.json());
app.use(cors());
// Connected Database
Mongo.connect("mongodb://localhost:27017/Iskuul").then(() =>
  console.log("Sucess Contected")
);

// insert Student
app.post("/create/student", async (req, res) => {
  const CreateStudent = iskulModel(req.body);
  const saveData = CreateStudent.save();
  if (CreateStudent) {
    res.send(saveData);
  }
}); // end Create of Stident

// read Student
app.get("/read/student", async (req, res) => {
  const ReadStudent = await iskulModel.find();
  if (ReadStudent) {
    res.send(ReadStudent);
  }
}); // end of read Student

// Update Student

app.put("/update/student/:id", async (req, res) => {
  const UpdateStudent = await iskulModel.updateOne(
    { _id: req.params.id },
    { $set: req.body }
  );
  if (UpdateStudent) {
    res.send("Sucess update");
  }
}); // end of update Student

// Delete Student

app.delete("/delete/student/:id", async (req, res) => {
  try {
    const result = await iskulModel.deleteOne({ _id: req.params.id });

    if (result.deletedCount === 1) {
      res.send({ message: "Success Delete" });
    } else {
      res.status(404).send({ message: "Student not found" });
    }
  } catch (err) {
    res.status(500).send({ message: "Error deleting student", error: err.message });
  }
});
 // End of Delete

app.listen(7011, () => console.log("Sucess Sever with port 7011"));
