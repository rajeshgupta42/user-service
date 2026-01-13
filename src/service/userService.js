const userRepository = require('../repository/userRepository');

exports.getUserById = (id) => {
  const user = userRepository.findById(id);
  if (!user) {
    throw new Error("User not found");
  }
  return user;
};

//Service Layer – “What should happen”
//Business logic, Rules, Decisions