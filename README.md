# Image to PDF Converter

A **MERN-style Image to PDF Web App** that allows you to upload multiple images and convert them into a single PDF file.  
Built with **React, Node.js, Express, Multer, and PDFKit** for a simple and smooth conversion flow.

---

## 🚀 Features
- Upload multiple image files at once.
- Drag and drop support for faster image selection.
- Preview selected images before conversion.
- Remove unwanted images before generating the PDF.
- Convert multiple images into a single downloadable PDF.
- Backend API built with Express.js, Multer, and PDFKit.

---

## 🛠️ Tech Stack
- **Frontend:** React.js, Vite, Axios, CSS
- **Backend:** Node.js, Express.js, Multer, PDFKit

---

## 📂 Project Structure

```bash
Image -PDF/
├── Backend/                # Express backend for PDF generation
│   ├── index.js            # API routes and PDF conversion logic
│   └── package.json
├── Frontend/
│   ├── package.json        # Frontend scripts
│   └── Client/
│       ├── src/
│       │   ├── App.jsx     # Main Image to PDF UI
│       │   ├── App.css     # Styling for the app
│       │   ├── index.css   # Global styles
│       │   └── main.jsx    # React entry point
│       └── package.json
└── README.md
```


## 💡 Key Learnings
- Handling **file uploads** in Node.js using Multer.
- Generating PDFs dynamically with **PDFKit**.
- Managing image previews and cleanup in React.
- Sending multipart form data from frontend to backend using Axios.
- Building a clean drag-and-drop file upload experience.

---

## 👨‍💻 Author
Developed by **Manthan Jain** ✨
