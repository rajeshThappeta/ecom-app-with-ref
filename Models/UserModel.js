import { Schema, model } from "mongoose";

//create cart schema
const cartSchema = new Schema({
  product: {
    type: Schema.Types.ObjectId,
    ref: 'product', //name of product model
  }
});

const userSchema = new Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
  },
  email: {
    type: String,
    required: [true, "Email required"],
    unique: true, //add to index
  },
  password: {
    type: String,
    required: [true, "Password is required"],
  },
  cart: {
    type: [cartSchema],
  },
});

export const UserModel = model("user", userSchema);
