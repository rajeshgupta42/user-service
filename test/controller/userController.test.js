const { getUser } = require('../../src/controller/userController');

test('controller returns user', () => {
  const req = { params: { id: "1" } };
  const res = {
    json: jest.fn()
  };

  getUser(req, res);
  expect(res.json).toHaveBeenCalledWith({ id: "1", name: "Rajesh" });
});
