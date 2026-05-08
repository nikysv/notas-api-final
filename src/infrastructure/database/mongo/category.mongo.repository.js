import CategoryModel from "./category.model.js";

export default class CategoryMongoRepository {
  async save(categoryEntity) {
    const category = new CategoryModel({
      name: categoryEntity.name,
      description: categoryEntity.description,
      userId: categoryEntity.userId,
    });
    const savedCategory = await category.save();
    return savedCategory.toObject();
  }

  async findByUserId(userId) {
    return await CategoryModel.find({ userId });
  }

  async findById(id) {
    const category = await CategoryModel.findById(id);
    return category ? category.toObject() : null;
  }

  async update(id, data) {
    const category = await CategoryModel.findByIdAndUpdate(id, data, {
      new: true,
    });
    return category ? category.toObject() : null;
  }

  async delete(id) {
    const category = await CategoryModel.findByIdAndDelete(id);
    return category ? true : false;
  }
}
