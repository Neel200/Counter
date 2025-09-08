
import React, { useState } from "react";
import "./App.css"; // 👈 import your CSS file

function App() {
  const [count, setCount] = useState(0);

  function decreaseHandler() {
    setCount(count - 1);
  }
  function increaseHandler() {
    setCount(count + 1);
  }
  function resetHandler() {
    setCount(0);
  }
  return (
    <div className="box">
      <div className="title">Increment && Decrement</div>
      <div className="card">
        <button onClick={decreaseHandler} className="btn">-</button>
        <div className="count">{count}</div>
        <button onClick={increaseHandler} className="btn">+</button>
      </div>
      <br/>
      <button onClick={resetHandler} className="reset-btn">Reset</button>
    </div>
  );
}
export default App;

/*
import NewProduct from './Components/NewProduct';

import Products from './Components/Products';

const App = () => {
  const products = [
    {
      id: 'p1',
      title: 'Nirma',
      amount: 100,
      date: new Date(2021, 8, 10),
    },
    { 
      id: 'p2', 
      title: 'Sirf Excel', 
      amount: 200, 
      date: new Date(2021, 2, 2) },
    {
      id: 'p3',
      title: 'Tide',
      amount: 130,
      date: new Date(2021, 12, 28),
    },
    {
      id: 'p4',
      title: 'Maggi',
      amount: 450,
      date: new Date(2021, 5, 5),
    },
  ];

  function printProductData(data) {
    console.log("i am inside APP.js")
    console.log(data)
  }

  return (
    <div>
      <NewProduct printProduct={printProductData}/>
      <Products items={products} />
    </div>
  );
}

export default App;*/