const Author = require('../models/Author');
class AuthorService {
  async createAuthor(data: any) {
    const author = new Author(data);
    return await author.save();
  }

  async getAllAuthors() {
    return await Author.find();
  }
}

export default new AuthorService();