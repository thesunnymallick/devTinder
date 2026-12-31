// The only user fields other people may see. Never add emailId or password.
const PUBLIC_USER_FIELDS = [
  "firstName",
  "lastName",
  "age",
  "bio",
  "skills",
  "gender",
  "photoUrl",
];

module.exports = { PUBLIC_USER_FIELDS };
