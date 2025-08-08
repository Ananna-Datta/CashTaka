import About from "@/About";
import App from "@/App";
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
    {
        Component: App,
        path:"/",
        children:[
            {
                Component:About,
                path:"/about"
            }
        ]
    }
])