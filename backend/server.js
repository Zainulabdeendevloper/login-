const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ✅ 1. Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/mydb")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

// ✅ 2. Make Schema & Model
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});
const User = mongoose.model("User", userSchema);

// ✅ 3. Routes
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "index.html")); 
});

app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  // Save data into MongoDB
  const newUser = new User({ name, email, password });
  await newUser.save();

  res.send(`
    <h1 style="text-align:center;">Data Saved to MongoDB!</h1>
    <p>Name: ${name}</p>
    <p>Email: ${email}</p>
  `);
});

// Get all users from MongoDB
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();  // get all users
    res.json(users);  // show in browser as JSON
  } catch (err) {
    res.status(500).send(err.message);
  }
});


// ✅ 4. Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
