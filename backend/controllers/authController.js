const User = require("../models/User");

// Register user
const register = async (req, res) => {
    try {
        const { username, email, password, role, specialistProfile } = req.body;

        // Check if user exists
        const userExists = await User.findOne({ $or: [{ email }, { username }] });
        if (userExists) {
            return res.status(400).json({
                success: false,
                message: "User already exists",
            });
        }

        // Create user object
        const userData = {
            username,
            email,
            password,
            role,
        };

        // Add specialist profile if role is specialist
        if (role === "specialist" && specialistProfile) {
            userData.specialistProfile = {
                price: specialistProfile.price || 0,
                experienceYears: specialistProfile.experienceYears || 0,
                expertise: specialistProfile.expertise || [],
                bio: specialistProfile.bio || "",
            };
        }

        // Create user
        const user = await User.create(userData);

        // Generate token
        const token = generateToken(user._id);

        res.status(201).json({
            success: true,
            data: {
                _id: user._id,
                username: user.username,
                email: user.email,
                role: user.role,
                specialistProfile: user.specialistProfile,
                token,
            },
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};
