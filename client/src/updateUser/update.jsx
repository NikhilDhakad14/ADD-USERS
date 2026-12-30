
import React, { useState, useEffect } from "react";
import "./update.css";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

const UpdateUser = () => {

    const navigate = useNavigate();

    // URL se ID nikalna
    const { id } = useParams();

    const [user, setUser] = useState({
        name: "",
        email: "",
        address: ""
    });

    // Purana user data fetch karna
    useEffect(() => {

        const fetchUser = async () => {
            try {

                const response = await axios.get(
                    `http://localhost:8000/api/user/${id}`
                );

                setUser(response.data);

            } catch (error) {

                toast.error("Failed to fetch user!");
                console.log(error);

            }
        };

        fetchUser();

    }, [id]);


    // Input change hone par
    const handleChange = (e) => {

        const { name, value } = e.target;

        setUser({
            ...user,
            [name]: value
        });
    };


    // Form submit hone par
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await axios.put(
                `http://localhost:8000/api/user/${id}`,
                user
            );

            toast.success("User updated successfully!");

            navigate("/");

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Update failed!"
            );

            console.log(error);
        }
    };


    return (
        <div className="addUser">
            <div className="addUserCard">

                <div className="addUserHeader">
                    <div className="addUserIcon">+</div>

                    <h2>Update User</h2>

                    <p>Update the user details below.</p>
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
                        Update User
                    </button>

                </form>
            </div>
        </div>
    );
};

export default UpdateUser;
