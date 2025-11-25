import { response } from "express";
import uploadOnCloudinary from "../config/cloudinary.js";
import geminiResponse from "../gemini.js";
import User from "../models/user.model.js"
import moment from "moment";


export const getCurrentUser = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(400).json({ message: "user not found" });
    }

    // ✅ return the user
    return res.status(200).json(user);
  } catch (error) {
    return res.status(400).json({ message: "get current user error" });
  }
};

export const updateAssistant = async (req, res) => {
  try {
    const { assistantName, imageUrl } = req.body;
    let assistantImage;

    // If file uploaded
    if (req.file) {
      const uploadResult = await uploadOnCloudinary(req.file.path);
  assistantImage = uploadResult.secure_url;
    } 
    // If URL selected
    else {
      assistantImage = imageUrl;
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        assistantName,
        assistantImage, // FIXED NAME
      },
      { new: true }
    ).select("-password");

    return res.status(200).json(user);

  } catch (error) {
    return res.status(400).json({ message: "update assistant error" });
  }
};

export const askToAssistant= async(req,res)=>{
  try {
      const { command } = req.body;
    if (!command) {
      return res.status(400).json({ response: "Command missing" });
    }
    const user=await User.findById(req.userId);
     if (!user) {
      return res.status(404).json({ response: "User not found" });
    }
    user.history.push(command)
    user.save()
    const userName= user.name
    const assistantName=user.assistantName
    const result = await geminiResponse(command,assistantName,userName)
    if (!result) {
      return res.status(500).json({ response: "Gemini returned empty response" });
    }
    
    const jsonMatch=result.match(/{[\s\S]*}/)
    if(!jsonMatch){
      return res.status(400).json({response:"sorry, i can't understand"})
    }
    const gemResult=JSON.parse(jsonMatch[0])
    console.log(gemResult);
    const type=gemResult.type

    switch(type){
      case 'get-data' :
        return res.json({
          type,
          userInput :gemResult.userInput,
          response: `current date is${moment().format
            ("YYYY-MM-DD")
          }`
        });
         case 'get-time' :
        return res.json({
          type,
          userInput :gemResult.userInput,
          response: `current time is${moment().format
            ("hh:mm A")
          }`
        });
         case 'get-day' :
        return res.json({
          type,
          userInput :gemResult.userInput,
          response: `Today is ${moment().format
            ("dddd")
          }`
        });
         case 'get-month' :
        return res.json({
          type,
          userInput :gemResult.userInput,
          response: `current month is${moment().format
            ("MMMM")
          }`
        });
        case 'google-search':
        case 'youtube-search':
        case 'youtube-play':
        case 'general' :
        case 'calculator-open':
        case "instagram-open":
        case 'facebook-open':
        case'weather-show':
        return res.json({
          type, 
          userInput:gemResult.userInput,
          response:gemResult.response,
        })

        default : 
        return res.status(400).json({response:"i didn't understand that command."})
    }
  } catch (error) {
    return res.status(500).json({response:"ask assistant error"})
    
  }
}

// export const updateAssistant= async(req,res)=>{
//   try {
//     const {assistantName,imageUrl}=req.body
//     let assistantIamge;
//   if(req.file){
//     assistantIamge=await uploadOnCloudinary(req.file.path)
//   }else{
//     assistantIamge=imageUrl
//   }
//   const user=await User.findByIdAndUpdate(req.userId,
//     {assistantName, assistantImage},{new:true}
//   ).select("-password")
//   return res.status(200).json(user)

//   } catch (error) {
//     return res.status(400).json({ message: "update assistant  error" });
//   }
// }
