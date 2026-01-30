
const Category = require('../models/Category');

class CategoryService {
  async createCategory(data: any) {
    const category = new Category(data);
    return await category.save();
  }

  async getAllCategories() {
    return await Category.find().sort({ order: 1 });
  }
}

export default new CategoryService();