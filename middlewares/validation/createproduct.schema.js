import { z } from "zod";

const createProductSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(200, "Name too long"),

  brand: z
    .string()
    .trim()
    .min(1, "Brand is required")
    .max(150, "Brand name too long"),

  sku: z.string().trim().min(1, "SKU is required"),

  category: z
    .string()
    .trim()
    .min(1, "Category is required")
    .max(100, "Category too long")
    .optional(),

  quantity: z
    .number()
    .int("Quantity must be a whole number")
    .min(1, "Quantity must be at least 1"),

  price: z.number().positive("Price must be greater than 0"),

  status: z
    .enum(["ACTIVE", "INACTIVE"], { message: "Invalid status" })
    .optional(),
});

export default createProductSchema;
