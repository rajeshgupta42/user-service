const userRepository = require('../repository/userRepository');

exports.getUserById = (id) => {
  return userRepository.findById(id);
};

//Service Layer – “What should happen”
//Business logic, Rules, Decisions