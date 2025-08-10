import React, { useState } from "react";
import axios from "axios";
import { FaCloudUploadAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const FadeInCaption = ({ text }) => {
  const words = text.split(" ");
  return (
    <motion.div className="text-center">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: i * 0.1,
            duration: 0.4,
            ease: "easeOut",
          }}
          style={{ display: "inline-block", marginRight: "4px" }}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};

const App = () => {
  const [preview, setPreview] = useState();
  const [captions, setcaptions] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result); // Base64 string
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fileInput = document.getElementById("fileUpload");
    const file = fileInput.files[0];

    if (!file) {
      alert("Please upload an image first");
      return;
    }

    const formData = new FormData();
    formData.append("image", file); // must match backend field name

    const res = await axios.post("http://localhost:3000/caption", formData);
    setcaptions(res.data.caption);
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
      <div className="w-[35rem] h-80 bg-zinc-900/40 backdrop-blur-lg shadow-2xl p-6 rounded-2xl flex gap-6 border border-zinc-700/40">
        <form
          className="flex flex-col gap-4 flex-1 items-center justify-center"
          onSubmit={handleSubmit}
        >
          {/* Label triggers file input */}
          <label
            htmlFor="fileUpload"
            className="w-44 h-44 rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-zinc-500 bg-zinc-800/60 cursor-pointer hover:border-sky-500 hover:scale-105 transition-transform duration-300 shadow-lg overflow-hidden"
          >
            {preview ? (
              <img
                src={preview}
                alt="Preview"
                className="w-full h-full object-cover rounded-xl"
              />
            ) : (
              <>
                <FaCloudUploadAlt className="text-5xl text-zinc-300" />
                <span className="text-sm text-zinc-400 mt-2">
                  Click to Upload
                </span>
              </>
            )}
          </label>

          {/* Hidden file input */}
          <input
            type="file"
            id="fileUpload"
            className="hidden"
            name="image"
            onChange={handleFileChange}
            accept="image/*"
          />

          {/* Button */}
          <button className="px-4 py-2 rounded-lg active:scale-95 transition-all hover:bg-sky-600 bg-sky-500 text-white font-medium shadow-lg">
            Generate Caption
          </button>
        </form>

        {/* Output/Caption Area */}
        <div className="flex-1 rounded-xl bg-zinc-800/50 border border-zinc-700 p-4 text-zinc-400">
          {captions && <FadeInCaption text={captions} />}
        </div>
      </div>
    </div>
  );
};

export default App;
