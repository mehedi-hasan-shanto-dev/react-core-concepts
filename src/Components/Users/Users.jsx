import React from "react";
import { use } from "react";

const Users = ({ fetchUsers }) => {
  const users = use(fetchUsers);
  console.log(users);

  return (
    <div className="border p-5 m-5 rounded-xl text-2xl bg-amber-50">
      <h3>Users: </h3>
    </div>
  );
};

export default Users;
