const { GoogleGenAI } = require("@google/genai");
const ai = new GoogleGenAI({});

async function generateCaption(base64Image) {
    const contents = [
        {
        inlineData:{
            mimeType: "image/jpeg",
        data: base64Image,
        }
    },
    { text: "Caption this image"}
    ]
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: contents,
    config:{
        systemInstruction: `
        You are an expert in giving captions for images
        You generate very good caption for the images
        You use emojis in the caption of the image
        The generated captions must be short and concise`
    }
  });
  // console.log(response.text);
  return response.text;
}

module.exports = generateCaption;