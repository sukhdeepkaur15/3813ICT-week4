// server/auth.js
class User {
  constructor(username, birthdate, age, email, password, valid=false) {
    this.username = username;
    this.birthdate = birthdate;
    this.age = age;
    this.email = email;
    this.password = password;
    this.valid = valid;
  }
}

const users = [
  new User("user1", "2000-01-01", 23, "user1@example.com", "pass1"),
  new User("user2", "1998-05-05", 25, "user2@example.com", "pass2"),
  new User("user3", "1995-10-10", 28, "user3@example.com", "pass3")
];

const express = require('express');
const router = express.Router();

router.post('/api/auth', (req, res) => {
  const { email, password } = req.body;
  let user = users.find(u => u.email === email && u.password === password);
  if(user) {
    user.valid = true;
    const { password, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  } else {
    res.json({ valid: false });
  }
});

module.exports = router;
