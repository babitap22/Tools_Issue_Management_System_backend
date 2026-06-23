import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const mechanicSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      validate: {
        validator: function (v) {
          return /^([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/.test(v);
        },
        message: (props) => `${props.value} is not a valid email!`,
      },
    },
    mobileNo: {
      type: String,
      required: true,
      unique: true,
      validate: {
        validator: function (v) {
          return /^\d{10}$/.test(v);
        },
        message: (props) => `${props.value} must be a 10-digit mobile number!`,
      },
    },
    password: {
      type: String,
      required: true,
      validate: {
        validator: function (v) {
          return /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/.test(v);
        },
        message:
          "Password must be at least 8 characters long, include letters, numbers, and at least one special character.",
      },
    },
    picture: {
      type: String,
      default: null,
    },
    level: {
      type: String,
      required: true,
      enum: ["Expert", "Medium", "New Recruit", "Trainee"],
      default: "Trainee",
    },
  },
  {
    timestamps: true,
  }
);

// Middleware to hash the password before saving
mechanicSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }
  next();
});

// Method to compare passwords
mechanicSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

const MechanicModel = mongoose.model("Mechanic", mechanicSchema);

export default MechanicModel;
