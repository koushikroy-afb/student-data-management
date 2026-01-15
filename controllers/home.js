import student from "../models/studentSchema.js";

const home = async (req, res) => {
  const records = await student.find({});
  res.render("index", { records });
};

const student_new_record = async (req, res) => {
  res.render("student_new_record");
};

const add_new_record = async (req, res) => {
  try {
    await student.create(req.body);
    res.redirect("/");
  } catch (error) {
    console.log(error.message);
  }
};

const edit_student_record = async (req, res) => {
  try {
    const record = await student.findById(req.params.id);
    res.render("update_reord", { record });
  } catch (error) {
    console.log(error.message);
  }
};

const update_reord = async (req, res) => {
  try {
    await student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.redirect("/");
  } catch (error) {
    console.log(error.message);
  }
};
const delete_student = async (req, res) => {
 
    await student.findByIdAndDelete(req.params.id);
    res.redirect("/");
  


}

const search_student = async (req, res) => {
  try {
    const searchKey = (req.body.search || "").trim();

    
    if (searchKey.length === 0) {
      return res.redirect("/");
    }

    const records = await student.find({
      name: { $regex: searchKey, $options: "i" }
    });

    res.render("result", {
      records,
      searchQuery: searchKey
    });
  } catch (error) {
    console.log(error.message);
    res.redirect("/");
  }
};


export {
  home,
  student_new_record,
  add_new_record,
  edit_student_record,
  update_reord,
  delete_student,
  search_student
};
