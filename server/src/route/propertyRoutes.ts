import express from "express";
import { authorize } from "../middleware/requireAuth.js";
import { authenticate } from "../middleware/verifyToken.js";
import { addPropertyValidation } from "../validation/index.js";
import { addProperty, getAllProperties } from "../controller/property.js";

const Router = express.Router();

Router.post(
  "/add-property",
  authenticate,
  authorize("admin", "agent"),
  addPropertyValidation,
  addProperty,
);

Router.get(
  "/get-all-properties",
  authenticate,
  authorize("admin", "agent", "user"),
  getAllProperties,
);

export default Router;