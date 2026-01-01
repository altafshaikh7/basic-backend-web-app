import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
    complete: {
      type: Boolean,
      default: false,
    },
    CreatedBy: {
      type: mongoose.Schema.types.ObjectId,
      ref: 'User',
    },
    SubTodos: [
      {
        type: mongoose.schema.type.ObjectId,
        ref: 'SubTodo',
      },
    ], //Array of Sub-Todos
  },
  { timestamps: true }
);

export const Todo = mongoose.model('Todo', todoSchema);
