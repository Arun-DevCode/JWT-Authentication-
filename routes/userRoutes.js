const express = require("express");
const router = express.Router();

//Controllers
const {
  handleUserLogin,
  handleUserRegister,
} = require("../controllers/userController");

//Middleware
const authenticate = require("../middleware/authenticate");

// Create new user
router.post("/register", handleUserRegister);

//Login
router.post("/login", handleUserLogin);

router.get("/test",authenticate,(req, res) => {
  res.json({ message: "Working.." });
});


// // Aggregation : find user who's equal to age 45
// router.get("/getuserbyage", (req, res) => {
//   const age = req.body.age; // 45

//   //Aggregate : Set of query through method
//   const results = User.aggregate([
//     // Match : Find user equal to 45 age
//     {
//       $match: { age: 45 }, // Results : User with age 45
//     },
//     {
//       $group: {
//         _id: "$age", // Indexing ?
//         minAge: { age: 45 },
//         maxAge: { $gt: { age: 45 } },
//         count: { $sum: 1 }, // Count of user with age 45
//       },
//     },
//     {
//       $sort: { name: -1 }, // 1 : alphabets -1 : no alphabets
//     },
//     {
//       $limit: 6, // user list first 6 user details
//     },
//     {
//       $skip: { age: 12 }, // age is 12 ?
//     },
//     {
//       $lookup: {
//         from: "user",
//         localField: "name",
//         foreignField: "userName",
//         as: "PlacedOrderDetails",
//       },
//     },
//     {
//       $project: {
//         _id: 0,
//         username: 1,
//         userAge: 1,
//         agePeopleCount: 1,
//       },
//     },
//   ]);

//   res.json({ message: "Found User above or equal to 45 age.", data: results });
// });

// // // Aggregation: Count users by city
// // router.get('/aggregate/city', async (req, res) => {
// //     try {
// //         const result = await User.aggregate([
// //             { $group: { _id: '$city', count: { $sum: 1 } } },
// //             { $sort: { count: -1 } }
// //         ]);
// //         res.send(result);
// //     } catch (err) {
// //         res.status(500).send(err.message);
// //     }
// // });

// // // Aggregation: Average age per city
// // router.get('/aggregate/average-age', async (req, res) => {
// //     try {
// //         const result = await User.aggregate([
// //             { $group: { _id: '$city', averageAge: { $avg: '$age' } } }
// //         ]);
// //         res.send(result);
// //     } catch (err) {
// //         res.status(500).send(err.message);
// //     }
// // });

module.exports = router;
