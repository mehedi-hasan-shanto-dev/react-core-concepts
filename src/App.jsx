import { Suspense } from "react";
import "./App.css";
import Batsman from "./Components/Batsman/Batsman";
import Counter from "./Components/Counter/Counter";
import Users from "./Components/Users/Users";
import Friends from "./Components/Friends/Friends";
import Pst from "./Components/Pst/Pst";
import Players from "./Components/PLayers/Players";

// const fetchUsers = fetch("https://jsonplaceholder.typicode.com/users").then(
//   (res) => res.json(),
// );

// const fetchFrinds = async () => {
//   const res = await fetch("https://jsonplaceholder.typicode.com/users");
//   return res.json();
// };

// const fetchPsts = async () => {
//   const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//   return res.json();
// };

//App is start from hare--------------------------------------->>>>>>
function App() {
  // const fetchPromis = fetchPsts();
  // const friendsPromise = fetchFrinds();

  function handleClick() {
    alert("I am clicked");
  }
  const handleClick3 = () => {
    alert("Click 3");
  };

  const handleAdd5 = (num) => {
    const newNumber = num + 5;
    alert(newNumber);
  };

  return (
    <>
      <Players></Players>
      {/* <Suspense fallback={<h1>Do not power off your phone.......</h1>}>
        <Pst fetchPromise={fetchPromis}></Pst>
      </Suspense> */}
      {/* <Suspense fallback={<h3>Loading......</h3>}>
        <Friends friendsPromise={friendsPromise}></Friends>
      </Suspense> */}
      {/* <Suspense fallback={<h3>loading for msg.....</h3>}>
        <Users fetchUsers={fetchUsers} />
      </Suspense> */}
      <Batsman />
      <Counter />

      <br />
      <button
        onClick={() => {
          handleAdd5(5);
        }}
        className="bg-blue-500 p-3 rounded-xl m-2 shadow-amber-50 text-white text-center text-2xl"
      >
        Add5
      </button>
      <h1 className="bg-blue-500 p-3 rounded-xl m-2 shadow-amber-50 text-white text-center text-2xl">
        Hello
      </h1>
      <button
        className="bg-blue-500 p-3 rounded-xl m-2 shadow-amber-50 text-white"
        onClick={handleClick}
      >
        Click Me
      </button>

      <button
        onClick={handleClick3}
        className="bg-blue-500 p-3 rounded-xl m-2 shadow-amber-50 text-white"
      >
        Button 2
      </button>

      <button
        className="bg-blue-500 p-3 rounded-xl m-2 shadow-amber-50 text-white"
        onClick={() => {
          alert("This is Click 2 function");
        }}
      >
        Click 2
      </button>

      <button
        className="bg-blue-500 p-3 rounded-xl m-2 shadow-amber-50 text-white"
        onClick={() => {
          alert("this is a dj function ok");
        }}
      >
        Dj Function
      </button>

      <button
        className="bg-blue-500 p-3 rounded-xl m-2 shadow-amber-50 text-white"
        onClick={() => {
          alert("You have so much kurkuri so you need kurkkuri function");
        }}
      >
        Kurkuri funciton
      </button>
      <button
        className="bg-blue-500 p-3 rounded-xl m-2 shadow-amber-50 text-white"
        onClick={() => {
          alert("She is married so don't disturb");
        }}
      >
        Tushi Function{" "}
      </button>
    </>
  );
}

export default App;
