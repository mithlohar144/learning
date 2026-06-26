import { createBrowserRouter } from "react-router";
import Register from "../Feature/Auth/page/Register";
import Layout from "../components/Layout/Layout";
import Home from "../comman/Home";


export const router = createBrowserRouter([
    {
        path: "/register",
        element: <Register />,
    },

    {
        element: <Layout />,
        children: [
            {
                path: "/",
                element: <Home />,
            }
        ]
    }
])