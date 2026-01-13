const { getUserById } = require('../../src/service/userService');

test('should return user by id', () => {
  const user = getUserById("1");
  expect(user.name).toBe("Rajesh");
});
