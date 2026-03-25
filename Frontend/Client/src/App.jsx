import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000";

function App() {
  const [images, setImages] = useState([]);
  const [isConverting, setIsConverting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    return () => {
      images.forEach((image) => {
        if (image.previewUrl) {
          URL.revokeObjectURL(image.previewUrl);
        }
      });
    };
  }, [images]);

  const handleFiles = (files) => {
    const fileArray = Array.from(files)
      .filter((file) => file.type.startsWith("image/"))
      .map((file) => ({
        file,
        id: `${file.name}-${file.lastModified}-${file.size}`,
        previewUrl: URL.createObjectURL(file),
      }));

    if (fileArray.length === 0) {
      setErrorMessage("Please choose image files only.");
      return;
    }

    setErrorMessage("");
    setImages((prev) => [...prev, ...fileArray]);
  };

  const handleChange = (event) => {
    handleFiles(event.target.files);
    event.target.value = "";
  };

  const handleDrop = (event) => {
    event.preventDefault();
    handleFiles(event.dataTransfer.files);
  };

  const removeImage = (index) => {
    setImages((prev) => {
      const imageToRemove = prev[index];

      if (imageToRemove?.previewUrl) {
        URL.revokeObjectURL(imageToRemove.previewUrl);
      }

      return prev.filter((_, imageIndex) => imageIndex !== index);
    });
  };

  const convertToPDF = async () => {
    if (images.length === 0) {
      setErrorMessage("Add at least one image before converting.");
      return;
    }

    const formData = new FormData();
    images.forEach((image) => formData.append("images", image.file));

    try {
      setIsConverting(true);
      setErrorMessage("");

      const response = await axios.post(`${API_BASE_URL}/convert`, formData, {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "images.pdf");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Unable to convert images right now. Please try again.",
      );
    } finally {
      setIsConverting(false);
    }
  };

  return (
    <div className="app">
      <div className="card">
        <h1>Image to PDF</h1>
        <p className="subtitle">Upload images and convert them into one PDF</p>

        <div
          className="drop-zone"
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
        >
          <p>Drag & drop images here</p>
          <span>or</span>
          <input type="file" multiple accept="image/*" onChange={handleChange} />
        </div>

        {errorMessage && <p className="error-message">{errorMessage}</p>}

        {images.length > 0 && (
          <div className="preview">
            {images.map((image, index) => (
              <div key={image.id} className="preview-item">
                <img src={image.previewUrl} alt={image.file.name} />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  aria-label={`Remove ${image.file.name}`}
                >
                  x
                </button>
              </div>
            ))}
          </div>
        )}

        <button
          className="convert-btn"
          type="button"
          onClick={convertToPDF}
          disabled={isConverting || images.length === 0}
        >
          {isConverting ? "Converting..." : "Convert to PDF"}
        </button>
      </div>
    </div>
  );
}

export default App;
