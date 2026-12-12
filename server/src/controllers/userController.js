// import Product from "../models/productModel.js";
import User from "../models/userModel.js";

// // POST
// export const createProduct = async (req, res) => {
//   try {
//     const { title, desc, img_url, price } = req.body;
//     let newProduct = await Product.create({ title, desc, img_url, price });
//     await newProduct.save();
//     return res.status(201).json({ message: "Category yaratildi", newProduct });
//   } catch (err) {
//     return res.status(500).json("Failed server");
//   }
// };

// GET
export const getAllUsers = async (req, res) => {
  try {
    let allUsers = await User.find();
    return res.status(200).json({ message: "Userslar", allUsers });
  } catch (err) {
    return res.status(500).json("Failed server");
  }
};

// GET by id
// export const getProduct = async (req, res) => {
//   try {
//     const { id } = req.params;
//     let allProduct = await Product.find({ _id: id });
//     return res.status(200).json({ message: "Productlar", allProduct });
//   } catch (err) {
//     return res.status(500).json("Failed server");
//   }
// };
// PUT
// export const updateProduct = async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const { title, desc, img_url, price } = req.body;

//     let update_product = await Product.findByIdAndUpdate(
//       { _id: id },
//       { title, desc, img_url, price },
//       { new: true },
//     );

//     if (!update_product) {
//       return res.status(404).json({ message: "Bunaqa product topilmadi!" });
//     }

//     return res
//       .status(200)
//       .json({ message: "Product yangilandi", update_product });
//   } catch (err) {
//     return res.status(500).json("Failed server");
//   }
// };

// // DELETE
// export const deleteProduct = async (req, res, next) => {
//   try {
//     const { id } = req.params;

//     let delete_product = await Product.findByIdAndDelete(id);
//     if (!delete_product) {
//       return res.status(404).json({ message: "Bunaqa product topilmadi!" });
//     }

//     return res.status(200).json({ message: "product o'chirildi" });
//   } catch (err) {
//     return res.status(500).json("Failed server");
//   }
// };
