import mangoose from "mongoose";

const studentSchema = new mangoose.Schema({
    name: String,
    email: String,
    course: String,
});

const Student = mangoose.model("Student", studentSchema);
export default Student;

