import express from "express";
import { authorize } from "../middleware/requireAuth.js";
import { authenticate } from "../middleware/verifyToken.js";
import { addPropertyValidation } from "../validation/index.js";
import { addProperty, getAllProperties, getPropertyById, updateProperty, updatePropertyStatus } from "../controller/property.js";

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

Router.get(
  "/get-property/:id",
  authenticate,
  authorize("admin", "agent", "user"),
  getPropertyById,
);

Router.put(
  "/update-property/:id",
  authenticate, 
  authorize("admin", "agent"),
  updateProperty
);

Router.patch(
  "/update-propertyByStatus/:id",
  authenticate,
  authorize("admin", "agent"),
  updatePropertyStatus
)

export default Router;