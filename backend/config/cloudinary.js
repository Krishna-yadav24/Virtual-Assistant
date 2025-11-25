import {v2 as cloudinary} from "cloudinary"
import fs from "fs"
const uploadOnCloudinary= async () => {
    // Configuration
    cloudinary.config({ 
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
        api_key: process.env.CLOUDINARY_API_KEY, 
        api_secret: process.env.CLOUDINARY_API_SECRET, // Click 'View API Keys' above to copy your API secret
    });

    try {
         const uploadResult = await cloudinary.uploader
       .upload(filePath )
       fs.unlinkSync(filePath)
       return uploadResult.secure_url
    } catch (error) {
        return resizeBy.status(500).json({message:"cloudinary error"})
    }
}
export default  uploadOnCloudinary


// import { v2 as cloudinary } from "cloudinary";
// import fs from "fs";

// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
// });

// const uploadOnCloudinary = async (filePath) => {
//   try {
//     if (!filePath) return null;

//     // upload file
//     const result = await cloudinary.uploader.upload(filePath, {
//       resource_type: "image",
//     });

//     // remove local file
//     fs.unlinkSync(filePath);

//     return result.secure_url;  // RETURN URL ONLY ✔
//   } catch (error) {
//     console.log("Cloudinary upload error:", error);
//     return null; // return null on fail
//   }
// };

// export default uploadOnCloudinary;
