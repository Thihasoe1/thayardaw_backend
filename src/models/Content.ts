const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  title: {
    my: { type: String, required: true },
    pali: String                        
  },
  category: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Category', 
    required: true 
  },
  author: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Author', 
    required: true 
  },
  contentType: { 
    type: String, 
    enum: ['audio', 'text', 'video'], 
    default: 'audio' 
  },
  textContent: {
    pali: String,
    myTranslation: String
  },
  media: {
    audioUrl: String,
    durationSeconds: Number,
    fileSize: String
  },
  tags: [String],
  viewCount: { type: Number, default: 0 },
  isFeatured: { type: Boolean, default: false }
}, { timestamps: true });

contentSchema.index({ 'title.my': 'text', tags: 'text' });

module.exports = mongoose.model('Content', contentSchema);