import React from "react";

const Friend = ({ friend }) => {
  const { name, email, username, phone } = friend;
  return (
    <div className="card shadow-2xl">
      <h1>Name : {name} </h1>
      <h2>Email : {email}</h2>
      <h4>userName : {username}</h4>
      <h5>Phone : {phone}</h5>
    </div>
  );
};

export default Friend;
