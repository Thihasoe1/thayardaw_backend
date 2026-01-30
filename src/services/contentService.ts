const Content = require('../models/Content');

class ContentService {

  async getAllContents(filter = {}) {
    return await Content.find(filter)
      .populate('author', 'name title photoUrl')
      .populate('category', 'name')
      .sort({ createdAt: -1 });
  }


  async getContentById(id: string) {
    const content = await Content.findById(id)
      .populate('author')
      .populate('category');
    
    if (content) {
      content.viewCount += 1;
      await content.save();
    }
    return content;
  }

  
  async createContent(data:any) {
    const newContent = new Content(data);
    return await newContent.save();
  }
}

export default new ContentService();