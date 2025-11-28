import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import "./App.css";
import { React, lazy, Suspense } from "react";
const Dashboard = lazy(() => import("./components/Dashboard"));
const Landing = lazy(() => import("./components/Landing"));
function App() {
  return (
    <div>
      <BrowserRouter>
        <Appbar />
        <Routes>
          <Route
            path="/dashboard"
            element={
              <Suspense fallback={"loading..."}>
                <Dashboard />
              </Suspense> 
            }
          />
          <Route
            path="/"
            element={
              <Suspense fallback={"loading..."}>
                <Landing />
              </Suspense>
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
function Appbar() {
  const navigate = useNavigate();

  return (
    <div>
      <button
        onClick={() => {
          navigate("/");
        }}
      >
        Landing page
      </button>

      <button
        onClick={() => {
          navigate("/dashboard");
        }}
      >
        Dashboard
      </button>
    </div>
  );
}

export default App;
// this code explains about how to use react-router-dom to navigate between different components
//  in a React application.

// The App component sets up the routing structure using BrowserRouter and Routes. It defines
//  two routes: one for the Dashboard component and another for the Landing component. The Appbar
//  component contains buttons that allow users to navigate between these two routes using the
// useNavigate hook from react-router-dom. When a button is clicked, it triggers navigation to
//  the specified path, updating the displayed component accordingly.
