import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddStudent = () => {
  const [name, setname] = useState("");
  const [LastName, setLastName] = useState("");
  const [Adress, setAdress] = useState("");
  const [Age, setAge] = useState("");
  const [Classs, setClass] = useState("");
  const [Number, setnumber] = useState("");

  const navigate=useNavigate()

  const Handpost = (e) => {
    e.preventDefault()
    axios
      .post("http://localhost:7011/create/student", {
        firs_name: name,
        Last_name: LastName,
        Adress: Adress,
        Age: Age,
        Class_name: Classs, // ✅ sax
        Phone_number: Number,
      })
      .then(() => {
        alert("Sucess Add Student");
        navigate("/")
      });
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <form className="bg-blue-500 p-10 w-[40%] h-[490px] rounded-xl ">
        <input
          value={name}
          onChange={(e) => setname(e.target.value)}
          className="w-96 h-10 rounded-lg pl-4 text-2xl outline-none shadow-lg"
          type="text"
          placeholder="Enter First_Name"
        />
        <br />
        <br />
        <input
          value={LastName}
          onChange={(e) => setLastName(e.target.value)}
          className="w-96 h-10 rounded-lg pl-4 text-2xl outline-none shadow-lg"
          type="text"
          placeholder="Enter last_Name"
        />
        <br />
        <br />
        <input
          value={Adress}
          onChange={(e) => setAdress(e.target.value)}
          className="w-96 h-10 rounded-lg pl-4 text-2xl outline-none shadow-lg"
          type="text"
          placeholder="Enter Adress"
        />
        <br />
        <br />
        <input
          value={Age}
          onChange={(e) => setAge(e.target.value)}
          className="w-96 h-10 rounded-lg pl-4 text-2xl outline-none shadow-lg"
          type="text"
          placeholder="Enter Age "
        />
        <br />
        <br />
        <input
          value={Classs}
          onChange={(e) => setClass(e.target.value)}
          className="w-96 h-10 rounded-lg pl-4 text-2xl outline-none shadow-lg"
          type="text"
          placeholder="Enter ClassName "
        />
        <br />
        <br />
        <input
          value={Number}
          onChange={(e) => setnumber(e.target.value)}
          className="w-96 h-10 rounded-lg pl-4 text-2xl outline-none shadow-lg"
          type="text"
          placeholder="Enter Phone_number "
        />
        <br />
        <br />
        <button
          className="px-7 py-3 text-2xl bg-red-500 rounded-lg"
          onClick={Handpost}
        >
          Sumbit
        </button>
      </form>
    </div>
  );
};

export default AddStudent;
