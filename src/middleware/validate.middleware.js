const validate = (schema) => {

    return (req, res, next) => {

        const { error, value } = schema.validate(req.body);

        if (error) {

            req.flash("error", error.details[0].message);

            return res.redirect(req.get("Referer") || "/");
        }

        req.body = value;

        next();
    };
};

module.exports = validate;