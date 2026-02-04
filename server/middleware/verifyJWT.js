const jwt = require("jsonwebtoken");

const verifyJWT = (req, res, next) => {
  const userHeader = req.headers.authorization || req.headers.Authorization || "";
  console.log("userHeader", userHeader)
  console.log("startwith Bearer",userHeader.startsWith('Bearer '))
  if (!userHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' })
  }
  const token = userHeader.split(" ")[1]
  console.log(token)

  try {
    const payload = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    req.user = { id: payload.userId };
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
}

module.exports = verifyJWT;
