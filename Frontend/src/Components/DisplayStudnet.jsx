import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";

const DisplayStudnet = () => {
  const [data, setData] = useState([]);
  const HandalRead = () => {
    axios.get("http://localhost:7011/read/student").then((res) => {
      setData(res.data);
    });
  };
  useEffect(() => {
    HandalRead();
  }, []);
  return (
    <div className="flex justify-center items-start py-20">
      <div>
        <NavLink to="/AddStudent">
          {" "}
          <button className="px-8 py-3 rounde-lg text-2xl bg-green-500 mb-4  mt-10">
            Add_Student
          </button>
        </NavLink>
        <table>
          <thead className="bg-blue-500 ">
            <tr>
              <th className="px-12 py-3 text-2xl">First_ame</th>
              <th className="px-12 py-3 text-2xl">Last_name</th>
              <th className="px-12 py-3 text-2xl">Adress</th>
              <th className="px-12 py-3 text-2xl">Age</th>
              <th className="px-12 py-3 text-2xl">Class_name</th>
              <th className="px-12 py-3 text-2xl">Phone_Number</th>
              <th className="px-12 py-3 text-2xl">Actions</th>
            </tr>
          </thead>
          {data.length > 0
            ? data.map((e) => {
                return (
                  <tbody>
                    <tr>
                      <td className="px-12 text-2xl">{e.firs_name}</td>
                      <td className="px-12 text-2xl">{e.Last_name}</td>
                      <td className="px-12 text-2xl">{e.Adress}</td>
                      <td className="px-12 text-2xl">{e.Age}</td>
                      <td className="px-12 text-2xl">{e.Class_name}</td>
                      <td className="px-12 text-2xl">{e.Phone_number}</td>
                      <td className="px-12 text-2xl">
                        <div>
                          <i className="fa-solid fa-edit text-blue-500 font-bold text-2xl"></i>
                          <i className="fa-solid fa-trash text-red-500 font-bold text-2xl ml-4"></i>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                );
              })
            : "No data"}
        </table>
      </div>
    </div>
  );
};

export default DisplayStudnet;
