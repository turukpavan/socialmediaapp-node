const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {

    const token = req.cookies.accessToken;

    if (!token) {
        req.flash("error", "Please login first");
        return res.redirect("/auth/login");
    }

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_ACCESS_SECRET
        );

        req.user = decoded;

        next();

    } catch (error) {

        req.flash("error", "Session expired. Please login again");

        return res.redirect("/auth/login");
    }
};

module.exports = authMiddleware;