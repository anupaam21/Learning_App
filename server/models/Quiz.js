import mongoose from 'mongoose';

const quizSchema = new mongoose.Schema({
  lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson', required: true, unique: true },
  questions: [{ _id: false, question: String, options: [String], answer: Number }],
});

export default mongoose.model('Quiz', quizSchema);
