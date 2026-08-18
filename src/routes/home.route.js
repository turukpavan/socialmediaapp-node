const router = require("express").Router();
const authMiddleware = require('../middleware/auth.middleware')
const homeController = require("../controllers/home.controller")

router.get("/",authMiddleware,homeController.showHome);

module.exports = router