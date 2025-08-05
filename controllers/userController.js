const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const User = require("../models/user");

const handleUserRegister = async (req, res) => {
  const userDetails = req.body;
  
  try {
    if (!userDetails.name || !userDetails.age || !userDetails.email)
      return res.json({ message: "All fields are required!" });

    const checkUser = await User.findOne({ email:userDetails.email }); // return matched user details
    // Check exists user ?
    if (checkUser) {
      res.json({ message: "User Already registered!" });
    }
    // Hashing Password
    const hashedPassword = await bcrypt.hash(userDetails.password,10);
    // Create new user
    const user = new User({ ...req.body, password: hashedPassword });
    await user.save();
    res.status(201).send(user);
  } catch (err) {
    res.status(400).send(err.message);
  }
};

const handleUserLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Check if user exists
    const user = await User.findOne({ email });
    
    if (!user) {
      return res.status(404).send("User not found");
    }

    // Compare password
    // const isMatch = await bcrypt.compare(password, user.password);
    // if (!isMatch) {
    //   return res.status(401).send("Invalid credentials");
    // }
    // console.log(isMatch);
    
    // (Optional) Create JWT token
    const token = jwt.sign({ id: user._id }, "entri", {
      expiresIn: "1d",
    });
    console.log(token);
    
    // Success response
    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
      },
      token, // Optional
    });
  } catch (err) {
    console.log(err);
    
    res.status(500).send(err.message);
  }
};

module.exports = { handleUserRegister, handleUserLogin };
