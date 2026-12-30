
import User from "../model/userModel.js";

// CREATE USER
export const createUsers = async (req, res) => {
  try {
    const newUser = new User(req.body);
    const { email } = newUser;

    const userExist = await User.findOne({ email });

    if (userExist) {
      return res.status(400).json({
        message: "User already exists."
      });
    }

    const savedData = await newUser.save();

    res.status(201).json(savedData);

  } catch (error) {
    res.status(500).json({
      errorMessage: error.message
    });
  }
};

// GET ALL USERS
export const getAllUsers = async (req, res) => {
  try {
    const userData = await User.find();

    res.status(200).json(userData);

  } catch (error) {
    res.status(500).json({
      errorMessage: error.message
    });
  }
};

// GET USER BY ID
export const getUserById = async (req, res) => {
  try {
    const id = req.params.id;

    const userExist = await User.findById(id);

    if (!userExist) {
      return res.status(404).json({
        message: "User not exists."
      });
    }

    res.status(200).json(userExist);

  } catch (error) {
    res.status(500).json({
      errorMessage: error.message
    });
  }
};

// UPDATE USER
export const updateUserById = async (req, res) => {
  try {
    const id = req.params.id;

    const updatedData = await User.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedData) {
      return res.status(404).json({
        message: "User not exists."
      });
    }

    res.status(200).json(updatedData);

  } catch (error) {
    res.status(500).json({
      errorMessage: error.message
    });
  }
};

// DELETE USER
export const deleteUserById = async (req, res) => {
  try {
    const id = req.params.id;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({
        message: "User not found."
      });
    }

    res.status(200).json({
      message: "User deleted successfully."
    });

  } catch (error) {
    res.status(500).json({
      errorMessage: error.message
    });
  }
};
