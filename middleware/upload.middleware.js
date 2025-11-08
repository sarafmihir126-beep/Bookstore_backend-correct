import multer from "multer"


const storage = multer.memoryStorage()

const filefilter = (req,file,cb) => {
    if(file.mimetype.startswith("image/")) cb(null, true);
        else{
            cb(new Error("only images are allowed"), false);
            
        }
}

export const upload = multer({
    storage,
    filefilter,
    limit: {fileSize: 5 * 1024 * 1024}
})