import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../../config/index.js";


const auth = (...roles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader) {
        return res.status(401).json({ message: "No token provided" });
      }

      const token = authHeader.includes(" ") ? authHeader.split(" ")[1]?.trim() : authHeader.trim();
       console.log(token)
      const decoded = jwt.verify(
        token!,
        config.secret
      ) as JwtPayload;

      req.user = decoded;

      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({ message: "Forbidden" });
      }

      next();
    } catch (err: any) {
      res.status(401).json({ message: err.message });
      console.log(err.message)
    }
  };
};

export default auth;
