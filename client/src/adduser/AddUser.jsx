import React, { useState } from "react";
import "./Adduser.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const AddUser = () => {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        name: "",
        email: "",
        address: ""
    });

    // Input change hone par
    const handleChange = (e) => {

        const name = e.target.name;
        const value = e.target.value;

        setUser({
            ...user,
            [name]: value
        });
    };

    // Form submit hone par
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await axios.post(
                "http://localhost:8000/api/user",
                user
            );

            toast.success("User added successfully!");

            navigate("/");

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Something went wrong!"
            );

            console.log(error);
        }
    };

    return (
        <div className="addUser">
            <div className="addUserCard">

                <div className="addUserHeader">
                    <div className="addUserIcon">+</div>
                    <h2>Add New User</h2>
                    <p>Enter the details below to create a new user.</p>
                </div>

                <form className="addUserForm" onSubmit={handleSubmit}>

                    <div className="inputGroup">
                        <label htmlFor="name">Full Name</label>

                        <input
                            type="text"
                            name="name"
                            id="name"
                            placeholder="Enter your name"
                            value={user.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="inputGroup">
                        <label htmlFor="email">Email Address</label>

                        <input
                            type="email"
                            name="email"
                            id="email"
                            placeholder="Enter your email"
                            value={user.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="inputGroup">
                        <label htmlFor="address">Address</label>

                        <input
                            type="text"
                            name="address"
                            id="address"
                            placeholder="Enter your address"
                            value={user.address}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit" className="addSubmitBtn">
                        Add User
                    </button>

                </form>
            </div>
        </div>
    );
};

export default AddUser;