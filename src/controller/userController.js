const userService = require('../service/userService');

exports.getUser = (req, res) => {
  const user = userService.getUserById(req.params.id);
  res.json(user);
};
//Controller Layer – “Entry point”
//Handle request, Send response, No business logic