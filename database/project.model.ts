import { model, models, Schema } from "mongoose";

export interface IProject extends Document {
  title: string;
  slug: string;
  description: string;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"]
    },
    slug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    description: {
      type: String,
      required: false,
      trim: true,
      maxlength: [1000, "Description cannot exceed 1000 characters"]
    }
  }
)

const Project = models.Project || model<IProject>('Project', ProjectSchema);
export default Project;