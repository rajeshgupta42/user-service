const users = [{ id: "1", name: "Rajesh" }];

exports.findById = (id) => {
  return users.find(u => u.id === id);
};
