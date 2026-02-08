import multer, {diskStorage} from "multer";
import path from "path";
import fs from "fs";

const uploadsFolder = path.join(process.cwd(), "uploads", "resumes");
if (!fs.existsSync(uploadsFolder))
  fs.mkdirSync(uploadsFolder, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsFolder);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${Date.now()}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = /pdf|doc|docx/;
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowed.test(ext)) cb(null, true);
  else cb(new Error("Only pdf/doc/docx allowed"));
};

export const uploadResume = multer({ storage, fileFilter }).single("resume");