const users = [{ id: "1", name: "Rajesh" }];

exports.findById = (id) => {
  return users.find(u => u.id === id);
};
// Repository Layer – “Where data comes from”
// Fetch user data, No business rules, No decisions