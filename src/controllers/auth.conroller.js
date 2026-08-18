const authService = require("../services/auth.service")

exports.showLogin = (req, res) => {
    res.render("auth/login/index");
}

exports.login = async (req, res) => {
    try {
        const userData = req.body;

        const token = await authService.login(userData);

        res.cookie("accessToken", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 15 * 60 * 1000
        });

        return res.redirect("/");

    } catch (error) {

        req.flash("error", error.message);

        return res.redirect("/auth/login");
    }
};
exports.logout = async (req, res) => {

    res.clearCookie("accessToken", {
        httpOnly: true,
        secure: false,
        sameSite: "lax"
    });

    req.flash(
        "success",
        "Logged out successfully"
    );

    return res.redirect("/auth/login");
};
exports.showRegister = async (req, res) =>{
    res.render("auth/register/index")
}

exports.register = async(req,res) => {
    try {
        const userData = req.body;
        const user = await authService.register(userData)
req.flash("success", "Account created successfully. Please login.");
return res.redirect("/auth/login");
    } catch (error) {
        req.flash("error",error.message);
        return res.redirect("/auth/register");
    }
}