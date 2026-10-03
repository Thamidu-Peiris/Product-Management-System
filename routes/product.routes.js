import express from "express";
import {
  CreateProduct,
  DeleteProduct,
  GetAllProducts,
  UpdateProduct,
} from "../controller/product.controller.js";
import validate, { validateParams } from "../middlewares/validation/validatation.schema.js";
import createProductSchema from "../middlewares/validation/createproduct.schema.js";
import updateProductSchema, {
  updateProductIdSchema,
} from "../middlewares/validation/updateproduct.schema.js";
import deleteProductSchema from "../middlewares/validation/deleteproduct.schema.js";

const ProductRoute = express.Router();

ProductRoute.post("/", validate(createProductSchema), CreateProduct);
ProductRoute.get("/", GetAllProducts);
ProductRoute.put(
  "/:id",
  validateParams(updateProductIdSchema),
  validate(updateProductSchema),
  UpdateProduct
);
ProductRoute.delete("/:id", validateParams(deleteProductSchema), DeleteProduct);

export default ProductRoute;
