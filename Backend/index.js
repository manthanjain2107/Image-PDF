const express = require("express");
const cors = require("cors");
const multer = require("multer");
const PDFDocument = require("pdfkit");

const app = express();
app.use(cors({
    origin: "*"
}));


const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

app.get("/", (req, res) => {
    res.json({
        message: "Image to PDF backend is running.",
        endpoints: {
            health: "GET /",
            convert: "POST /convert"
        }
    });
});

app.post("/convert", upload.array("images"), async (req, res) => {
    if (!req.files || req.files.length === 0) {
        return res.status(400).json({ message: "Please upload at least one image." });
    }

    const doc = new PDFDocument();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=images.pdf");

    doc.pipe(res);

    try {
        req.files.forEach((file, index) => {
            if (!file.mimetype.startsWith("image/")) {
                throw new Error(`Unsupported file type: ${file.originalname}`);
            }

            if (index !== 0) doc.addPage();
            doc.image(file.buffer, {
                fit: [500, 700],
                align: "center",
                valign: "center",
            });
        });

        doc.end();
    } catch (error) {
        if (!res.headersSent) {
            return res.status(400).json({ message: error.message || "Failed to create PDF." });
        }

        doc.destroy();
    }
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});
