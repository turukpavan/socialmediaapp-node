const { User } = require("../models/index");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const login = async (userData) => {
    const user = await User.findOne({
        where: {
            email: userData.email
        }
    });
    if (!user) {
        throw new Error("Email or password is not correct");
    }
    const isMatch = await bcrypt.compare(
        userData.password,
        user.password
    );
    if (!isMatch) {
        throw new Error("Email or password is not correct");
    }
    const token = jwt.sign(
        {
            userId: user.id,
            email: user.email
        },
        process.env.JWT_ACCESS_SECRET,
        {
            expiresIn: process.env.ACCESS_EXPIRY
        }
    );

    return token;
};

const register = async (userData) => {

    const existingUser = await User.findOne({
        where: {
            email: userData.email
        }
    });

    if (existingUser) {
        throw new Error("User email already exists");
    }

    const hashPass = await bcrypt.hash(
        userData.password,
        10
    );

    const createdUser = await User.create({
        name: userData.name,
        email: userData.email,
        password: hashPass
    });

    return createdUser;
};
module.exports = { login, register };