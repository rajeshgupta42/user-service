const users = [{ id: "1", name: "Rajesh" }];
const users = [{ id: "2", name: "Test" }];
const users = [{ id: "3", name: "Test1" }];

exports.findById = (id) => {
 const user = userRepository.findById(id);

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};
// Repository Layer – “Where data comes from”
// Fetch user data, No business rules, No decisions