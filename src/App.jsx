import React, { useState } from "react";
import Button from "./assets/components/Button";
import Card from "./assets/components/Card";

const App = () => {
  const [users, setUsers] = useState("");
  const [url, setUrl] = useState("");
  const [role, setRole] = useState("");
  const [desc, setDesc] = useState("");

  const storeUser = JSON.parse(localStorage.getItem("users")) || [];

  const [allusers, setAllusers] = useState(storeUser);

  const submitHandler = (e) => {
    e.preventDefault();

    const oldUsers = [...allusers];
    oldUsers.push({ users, url, role, desc });
    setAllusers(oldUsers);

    localStorage.setItem("users", JSON.stringify(oldUsers));

    setUsers("");
    setUrl("");
    setRole("");
    setDesc("");
  };

  const deleteHandler = (idx) => {
    var copyUsers = [...allusers];

    copyUsers.splice(idx, 1);

    setAllusers(copyUsers);
    localStorage.setItem("users", JSON.stringify(copyUsers));
  };

  return (
    <div className="min-h-screen bg-black text-white m-0 p-0 flex justify-center">
      <div>
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
        >
          <input
            className="p-3 m-2 border-2 rounded border-b-cyan-50"
            onChange={(e) => {
              setUsers(e.target.value);
            }}
            value={users}
            type="text"
            placeholder="Enter your name"
          />

          <input
            className="p-3 m-2 border-2 rounded border-b-cyan-50"
            onChange={(e) => {
              setUrl(e.target.value);
            }}
            value={url}
            type="text"
            placeholder="Enter your image url"
          />

          <input
            className="p-3 m-2 border-2 rounded border-b-cyan-50"
            onChange={(e) => {
              setRole(e.target.value);
            }}
            value={role}
            type="text"
            placeholder="Enter your role"
          />

          <input
            className="p-3 m-2 border-2 rounded border-b-cyan-50"
            onChange={(e) => {
              setDesc(e.target.value);
            }}
            value={desc}
            type="text"
            placeholder="Enter your Description"
          />

          <Button text="Submit" />
        </form>

        <Card allusers={allusers} deleteHandler={deleteHandler} />
      </div>
    </div>
  );
};

export default App;
