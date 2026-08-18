const router = require("express").Router();
const authController = require("../controllers/auth.conroller")
const validate = require("../middleware/validate.middleware");
const {loginSchema,registerSchema} = require("../validations/auth.validation")

router.get("/login",authController.showLogin)
router.post("/login",validate(loginSchema),authController.login);
router.get("/logout",authController.logout)

router.get("/register",authController.showRegister);
router.post("/register",validate(registerSchema),authController.register)

module.exports = router