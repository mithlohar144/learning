import UserModel from "../model/user.model.js";
import jwt from "jsonwebtoken";

async function sendToken(user, res, message){
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.cookie("token", token)
    res.status(201).json({ 
        message,
        success: true,
        user: {
            id: user._id,
            fullname: user.fullname,
            email: user.email,
            contact: user.contact
        },
        
    });
}
export const registerUser = async (req, res) => {
    const { fullname, email, contact, password } = req.body;
    try {
        const isExisting = await UserModel.findOne({
            $or: [
                { email },
                { contact }
            ]
        });
        if (isExisting) {
            return res.status(400).json({ message: "User already exists" });
        }
        const user = await UserModel.create({
            fullname,
            email,
            contact,
            password
        })
        await sendToken(user, res, "User registered successfully");
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
}

export const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = await UserModel.findOne({ email })
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        await sendToken(user, res, "Logged in successfully");
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
}