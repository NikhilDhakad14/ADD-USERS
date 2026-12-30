import React from "react";
import { User } from "./getuser/user";
import AddUser from "./adduser/AddUser";
import UpdateUser from "./updateUser/update";

import {
    createBrowserRouter,
    RouterProvider
} from "react-router-dom";

function App() {

    const router = createBrowserRouter([
        {
            path: "/",
            element: <User />
        },
        {
            path: "/add",
            element: <AddUser />
        },
        {
            path: "/update/:id",
            element: <UpdateUser />
        }
    ]);

    return <RouterProvider router={router} />;
}

export default App;