import { Request, Response } from "express";
import { Property } from "../model/Property.js";
import { errorResponse, successResponse } from "../utils/response.js";

// ADD PROPERTY
export async function addProperty(req: Request, res: Response) {
  const { title, description, price, address, city, state } = req.body;

  if (
    !title ||
    !description ||
    !price ||
    !address ||
    !city ||
    !state
  ) {
    errorResponse(res, "Missing required fields", 400);
    return;
  }

  // Save property to the database
  try {
    const newProperty = await Property.create({
      ...req.body,
      owner: req.auth?.id,
    });

    successResponse(res, "Property added successfully", 201, newProperty);
  } catch (error) {
    console.error("Error adding property:", error);
    errorResponse(res, "Failed to add property", 500);
  }
}

// GET ALL PROPERTIES
export async function getAllProperties(req: Request, res: Response) {
  try {
    let page: number = parseInt(req.query.page as string) || 1;
    let limit: number = parseInt(req.query.limit as string) || 10;
    const skip : number = (page - 1) * limit;
    const properties = await Property.find().sort({ createdAt: -1 }).populate("owner", "firstName lastName email role").skip(skip).limit(limit);
    successResponse(res, "Properties retrieved successfully", 200, properties);
  } catch (error) {
    console.error("Error retrieving properties:", error);
    errorResponse(res, "Failed to retrieve properties", 500);
  }
}
