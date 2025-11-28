// Without context API
// Just with prop drilling

// import React from "react";
// import { useState } from "react";
// function App() {
//   const [count, setCount] = useState(0);
//   return(
//     <div>
//       <Count count={count} setCount={setCount}/>
//     </div>
//   )
// }

// function Count({ count, setCount }) {
//   return <div>
//     <CountRenderer count={count}/>
//     <Buttons count={count} setCount={setCount}/>
//   </div>
// }
// function CountRenderer({count}){
//   return <div>
//     {count}
//   </div>
// }
// function Buttons({ count, setCount }) {
//   return (
//     <div>
//       <button
//         onClick={() => {
//           setCount(count + 1);
//         }}
//       >
//         Increases
//       </button>

//       <button
//         onClick={() => {
//           setCount(count - 1);
//         }}
//       >
//         Decreases
//       </button>
//     </div>
//   );
// }

// export default App;



// Now context API

import React, { createContext, useState, useContext } from "react";

// Create the context
const CountContext = createContext();

// App component (provider at the top level)
function App() {
  const [count, setCount] = useState(0);

  // Provide both count and setCount to the context
  return (
    <CountContext.Provider value={{ count, setCount }}>
      <Count />
    </CountContext.Provider>
  );
}

// Count component
function Count() {
  // Get setCount from context
  const { setCount } = useContext(CountContext);
  return (
    <div>
      <CountRenderer />
      <Buttons setCount={setCount} />
    </div>
  );
}

// CountRenderer component
function CountRenderer() {
  // Get count from context
  const { count } = useContext(CountContext);
  return <div>{count}</div>;
}

// Buttons component
function Buttons({ setCount }) {
  // Get count from context
  const { count } = useContext(CountContext);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
    </div>
  );
}

export default App;
