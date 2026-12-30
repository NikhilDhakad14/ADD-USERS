
import React, { useState, useEffect } from "react";
import "./user.css";
import axios from "axios";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const User = () => {

    const [users, setUsers] = useState([]);

    // GET ALL USERS
    useEffect(() => {

        const fetchData = async () => {
            try {
                const response = await axios.get(
                    "http://localhost:8000/api/users"
                );

                setUsers(response.data);

            } catch (error) {
                toast.error("Failed to fetch users!");
                console.log("Error:", error);
            }
        };

        fetchData();

    }, []);

    // DELETE USER
    const DeleteUser = async (id) => {
        try {
            await axios.delete(
                `http://localhost:8000/api/user/${id}`
            );

            toast.success("User deleted successfully!");

            setUsers(
                users.filter((user) => user._id !== id)
            );

        } catch (error) {
            toast.error(
                error.response?.data?.message || "User delete failed!"
            );
        }
    };

    return (
        <div className="userPage">

            <div className="userHeader">
                <div>
                    <h2>User Management</h2>
                    <p>Manage and view all registered users</p>
                </div>

                <Link to="/add" className="addUserBtn">
                    + Add New User
                </Link>
            </div>

            <div className="userTable">

                <table className="table align-middle">

                    <thead>
                        <tr>
                            <th>S.No.</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Address</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {users.map((user, index) => (
                            <tr key={user._id}>

                                <td>{index + 1}</td>

                                <td>
                                    <div className="userInfo">
                                        <div className="userAvatar">
                                            {user.name?.charAt(0).toUpperCase()}
                                        </div>

                                        <span>{user.name}</span>
                                    </div>
                                </td>

                                <td>{user.email}</td>
                                <td>{user.address}</td>

                                <td>
                                    <div className="actionButtons">

                                        <Link
                                            to={`/update/${user._id}`}
                                            className="updateBtn"
                                        >
                                            Update
                                        </Link>

                                        <button
                                            type="button"
                                            className="deleteBtn"
                                            onClick={() => DeleteUser(user._id)}
                                        >
                                            Delete
                                        </button>

                                    </div>
                                </td>

                            </tr>
                        ))}

                        {users.length === 0 && (
                            <tr>
                                <td colSpan="5" className="text-center">
                                    No users found
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>
        </div>
    );
};

export { User };
