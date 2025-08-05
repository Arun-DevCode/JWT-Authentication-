const jwt = require("jsonwebtoken");

function authenticate(req, res, next) {
  try {
    const token = req.headers.authorization.split(" ")[1];
    if (!token) {
      return res.json({ message: "User Not loggedin. Try to login!" });
    }
    const decoded = jwt.verify(token, "entri");

    if (!decoded) {
      return res.json({ message: "Invalid Token. Provide valid!" });
    }

    next();
  } catch (error) {
    res.json({ message: "Invalid Request!", error: error });
  }
}

module.exports = authenticate;
