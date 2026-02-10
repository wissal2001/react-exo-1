import React from "react";
import ProductDetail from "./ProductDetail.jsx";
import Majeur from "./Majeur.jsx";
import ProductList from "./ProductList.jsx";
function App({ products }) {
  return (
    <div>
      <h1>Liste des produits</h1>
      <ProductList products={products} />
    </div>
  );
}

export default App;





// function App() {
//   return (
//     <div>
//       <h1>Hello Wissal</h1>
//       <Majeur age={24} />
//       <ProductDetail
//         nom="Chocolat"
//         prix={5}
//         description="du bon chocolat noir"
//         quantite={5}
//       />
//     </div>
//   );
// }

// export default App;



// export default App;


// function App(props) {

//   console.log(props)

//   return (
//     <div>
//       <h1>Hello {props.name}</h1>
//     </div>
//   );
// }

// export default App;

// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
