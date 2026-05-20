const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const MONGODB_URI = "mongodb+srv://eleclabs:6Eba0874@cluster0.x4wuv.gcp.mongodb.net/smart_trash?retryWrites=true&w=majority";

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
});

const User = mongoose.models.User || mongoose.model("User", UserSchema);

async function main() {
  await mongoose.connect(MONGODB_URI);

  const password = await bcrypt.hash("123456", 10);

  await User.create({
    name: "Admin",
    email: "admin@test.com",
    password,
    role: "admin",
  });

  console.log("Admin created");
  process.exit();
}

main();