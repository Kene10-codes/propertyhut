import { Request, Response } from "express";
import { Property } from "../model/Property.js";
import { errorResponse, successResponse } from "../utils/response.js";

// ADD PROPERTY
export async function addProperty(req: Request, res: Response) {
  const { title, description, price, address, city, state } = req.body;

  if (!title || !description || !price || !address || !city || !state) {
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
    const skip: number = (page - 1) * limit;
    const properties = await Property.find()
      .sort({ createdAt: -1 })
      .populate("owner", "firstName lastName email role")
      .skip(skip)
      .limit(limit);
    successResponse(res, "Properties retrieved successfully", 200, properties);
  } catch (error) {
    console.error("Error retrieving properties:", error);
    errorResponse(res, "Failed to retrieve properties", 500);
  }
}

// GET PROPERTY BY ID
export async function getPropertyById(req: Request, res: Response) {
  const { id } = req.params;
  if (!id) {
    errorResponse(res, "Property ID is required", 400);
    return;
  }

  try {
    const property = await Property.findById(id).populate(
      "owner",
      "firstName lastName email role",
    );
    if (!property) {
      errorResponse(res, "Property not found", 404);
      return;
    }
    successResponse(res, "Property retrieved successfully", 200, property);
  } catch (error) {
    console.error("Error retrieving property:", error);
    errorResponse(res, "Failed to retrieve property", 500);
  }
}

// UPDATE PROPERTY
export async function updateProperty(req: Request, res: Response) {
  const { id } = req.params;
  if (!id) {
    errorResponse(res, "Property ID is required", 400);
    return;
  }
  try {
    const updatedProperty = await Property.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (!updatedProperty) {
      errorResponse(res, "Property not found", 404);
      return;
    }
    successResponse(res, "Property updated successfully", 200, updatedProperty);
  } catch (error) {
    console.error("Error updating property:", error);
    errorResponse(res, "Failed to update property", 500);
  }
}

// DELETE PROPERTY
export async function deleteProperty(req: Request, res: Response) {
  const { id } = req.params;
  if (!id) {
    errorResponse(res, "Property ID is required", 400);
    return;
  }
  let deletedProperty = await Property.findByIdAndDelete(id);
  successResponse(res, "Property deleted successfully", 200, deletedProperty);
}

// GET PROPERTIES BY OWNER
export async function getPropertiesByOwner(req: Request, res: Response) {
  const ownerId = req.auth?.id;
  if (!ownerId) {
    errorResponse(res, "Owner ID is required", 400);
    return;
  }
  let properties = await Property.find({ owner: ownerId }).populate(
    "owner",
    "firstName lastName email role",
  );

  successResponse(res, "Properties retrieved successfully", 200, properties);
}

// UPDATE PROPERTY STATUS
export async function updatePropertyStatus(req: Request, res: Response) {
  const { id } = req.params;
  const { status } = req.body;

  if (!id) {
    errorResponse(res, "Property ID is required", 400);
    return;
  }

  if (!status) {
    errorResponse(res, "Property status is required", 400);
    return;
  }

  try {
    const updatedProperty = await Property.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).populate("owner", "firstName lastName email role");

    if (!updatedProperty) {
      errorResponse(res, "Property not found", 404);
      return;
    }

    successResponse(res, "Property status updated successfully", 200, updatedProperty);
  } catch (error) {
    console.error("Error updating property status:", error);
    errorResponse(res, "Failed to update property status", 500);
  }
}

// GET PROPERTIES BY STATUS
export async function getPropertiesByStatus(req: Request, res: Response) {
  const status =
    typeof req.query.status === "string" ? req.query.status : undefined;

  if (!status) {
    errorResponse(res, "Property status is required", 400);
    return;
  }

  await Property.find({ status })
    .populate("owner", "firstName lastName email role")
    .then((properties) => {
      successResponse(res, "Properties retrieved successfully", 200, properties);
    })
    .catch((error) => {
      console.error("Error retrieving properties by status:", error);
      errorResponse(res, "Failed to retrieve properties by status", 500);
    });
}

// UPDATE ONE PROPERTY FIELD
// export async function updatePropertyField(req: Request, res: Response) {
//   const { id } = req.params;
//   const { field, value } = req.body;
//   if (!id || !field || !value) {
//   }
