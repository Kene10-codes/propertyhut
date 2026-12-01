import { Response, Request, NextFunction } from "express";
import { body, validationResult } from "express-validator";

const signupValidation = [
  // Validate last name
  body("lastName")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Last Name field cannot be empty"),

  // Validate first name
  body("firstName")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("First Name field cannot be empty"),

  // Validate email
  body("email")
    .isString()
    .trim()
    .isEmail()
    .withMessage("Please provide a valid email address")
    .notEmpty()
    .withMessage("Email field cannot be empty")
    .normalizeEmail(),

  // Validate email
  body("phone")
    .isMobilePhone("en-NG")
    .trim()
    .notEmpty()
    .withMessage("Phone cannot be empty"),

  // Validate password
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long")
    .notEmpty()
    .withMessage("Password field cannot be empty"),

  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }

    next();
  },
];

const loginValidation = [
  // Validate email
  body("email")
    .isString()
    .trim()
    .isEmail()
    .withMessage("Please provide a valid email address")
    .notEmpty()
    .withMessage("Email field cannot be empty")
    .normalizeEmail(),

  // Validate password
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long")
    .notEmpty()
    .withMessage("Password field cannot be empty"),

  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }

    next();
  },
];

const addPropertyValidation = [
  // Validate title
  body("title")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Proptery Title field cannot be empty"),

 // Validate description
  body("description")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Property description field cannot be empty"),

  // Validate property type
  body("propertyType")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Property Type field cannot be empty"),

  // Validate price
  body("price")
    .isNumeric()
    .trim()
    .notEmpty()
    .withMessage("Property Type field cannot be empty"),

  // Validate address
  body("address")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Property Address field cannot be empty"),

  body("city")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Property City field cannot be empty"),

  body("state")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Property State field cannot be empty"),

  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }

    next();
  },
];

export { signupValidation, loginValidation, addPropertyValidation };
