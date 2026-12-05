import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6, select: false },
    completed: [
      {
        _id: false,
        lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' },
        score: Number, // best quiz percentage
        at: { type: Date, default: Date.now },
      },
    ],
    badges: [String],
  },
  { timestamps: true }
);

userSchema.methods.toPublic = function () {
  return { id: this._id, name: this.name, email: this.email, completed: this.completed, badges: this.badges, createdAt: this.createdAt };
};

export default mongoose.model('User', userSchema);
