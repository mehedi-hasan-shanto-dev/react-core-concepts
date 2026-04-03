import React from "react";
import { use } from "react";
import Friend from "../Friend/Friend";
const Friends = ({ friendsPromise }) => {
  const frineds = use(friendsPromise);
  console.log(frineds);
  return (
    <div>
      <h1 className="text-2xl text-amber-500 bg-amber-50 p-5 m-5 rounded text-center items-center">
        He is {frineds.length} True Friend
      </h1>
      {frineds.map((friend) => (
        <Friend friend={friend}></Friend>
      ))}
    </div>
  );
};

export default Friends;
