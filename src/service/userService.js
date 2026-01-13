const userRepository = require('../repository/userRepository');

exports.getUserById = (id) => {
  return userRepository.findById(id);
};
