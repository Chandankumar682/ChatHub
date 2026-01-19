const upload = async (file) => {
  try {
    const formData = new FormData();
    formData.append("upload_preset", "chat-app-unsigned");
    formData.append("file", file);

    const response = await fetch(`https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`, {
      method: "POST",
      body: formData,
    }
    );

    const data = await response.json();

    if (data.error) {
      console.error("Cloudinary error:", data);
      return null;
    }

    return data.secure_url;
  } catch (error) {
    console.error("Upload failed:", error);
    return null;
  }
};

export default upload;
