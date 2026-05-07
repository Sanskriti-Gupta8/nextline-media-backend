const jwt = require('jsonwebtoken')

const {StatusCodes} = require('http-status-codes')

function authorizationMiddleware(req, res, next){
    const authHeader = req.headers.authorization;
    
      if (!authHeader) {
        return res
          .status(StatusCodes.UNAUTHORIZED)
          .json({ msg: "You are not authorized to access this api" });
      }
    
      const token = authHeader.split(" ")[1];
      let payload;
      try {
        payload = jwt.verify(token, "this-is-a-secret-key");
        req.user = payload;
        next();
      } catch (error) {
        res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Invalid Token" });
      }
}

module.exports = authorizationMiddleware