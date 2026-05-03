import { useState } from "react";
import "./App.css";
import Products from "./components/Products";
import NewProduct from "./components/NewProduct";
import Tours from "./components/Tours";
import { data } from "./data";

function App() {
  // const products = [
  //   { id: "p1", title: "Nirma", amount: 100, date: new Date(2023, 5, 28) },
  //   { id: "p2", title: "Surf Excel", amount: 200, date: new Date(2023, 4, 21) },
  //   { id: "p3", title: "Tide", amount: 300, date: new Date(2023, 7, 23) },
  //   { id: "p4", title: "Dettol", amount: 400, date: new Date(2023, 9, 20) },
  // ];

  // function addProductHandler(data) {   
  //   console.log("App.jsx", data);
  // }
  const [tours, setTours] = useState(data);
  function removeTour(id) {
    const newTours = tours.filter((tour) => tour.id !== id);
    setTours(newTours);
  }

  if(tours.length === 0) {
    return (
      <div className="no-tour">
        <h1>No Tours Left</h1>
        <button onClick={()=>setTours(data)} className="button">Refresh</button>
      </div>
    )
  }
  return (
    <>
      {/* <NewProduct onAddProduct={addProductHandler} />
      <Products items={products} /> */}

        <Tours className="tours" tours={tours} onRemoveTour={removeTour} ></Tours>
    </>
  );
}

export default App;
