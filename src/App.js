import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { routesData } from "./routes"
import "./App.css";

const App = () => {
  return (
    <div>
        <RouterProvider router={createBrowserRouter(routesData)}/>

    </div>
  )
}

export default App
