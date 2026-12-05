import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema({
  subject: { type: String, enum: ['html', 'css', 'js'], required: true },
  slug: { type: String, unique: true, required: true },
  title: { type: String, required: true },
  order: { type: Number, default: 0 },
  // Structured content: heading | text | code
  content: [{ _id: false, type: { type: String, enum: ['heading', 'text', 'code'] }, value: String, lang: String }],
  example: { html: String, css: String, js: String },
});

export default mongoose.model('Lesson', lessonSchema);
