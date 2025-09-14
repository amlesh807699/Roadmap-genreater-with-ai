const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

function generatePdf(roadmap, filePath) {
  return new Promise((resolve, reject) => {
    try {
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

      const doc = new PDFDocument({ margin: 50 });
      const writeStream = fs.createWriteStream(filePath);
      doc.pipe(writeStream);

      // Title
      doc.fontSize(22).text(`Roadmap: ${roadmap.name}`, { underline: true, align: 'center' });
      doc.moveDown(1.5);

      // Duration
      doc.fontSize(14).fillColor('blue').text(`Duration: ${roadmap.duration}`, { align: 'center' });
      doc.moveDown(2);

      // Loop through steps
      roadmap.roadmapData.steps.forEach((step, i) => {
        // Step heading
        doc.fontSize(16).fillColor('black').text(`${step.month}: ${step.goal}`, { underline: true });
        doc.moveDown(0.5);

        // Skills
        if (step.skills && step.skills.length > 0) {
          doc.fontSize(12).fillColor('black').text("Skills:", { continued: true });
          doc.text(` ${step.skills.join(", ")}`, { indent: 20 });
          doc.moveDown(0.5);
        }

        // Projects
        if (step.projects && step.projects.length > 0) {
          doc.fontSize(12).fillColor('black').text("Projects:");
          step.projects.forEach(p => {
            doc.text(`• ${p.title}: ${p.description}`, { indent: 20 });
          });
          doc.moveDown(0.5);
        }

        // Resources
        if (step.resources && step.resources.length > 0) {
          doc.fontSize(12).fillColor('black').text("Resources:");
          step.resources.forEach(r => {
            doc.text(
              `• ${r.type ? r.type + ": " : ""}${r.name}${r.author ? ` (Author: ${r.author})` : ""}${r.url ? " - " + r.url : ""}`,
              { indent: 20 }
            );
          });
        }

        doc.moveDown(1.5); // space before next step
      });

      doc.end();

      writeStream.on("finish", () => resolve());
      writeStream.on("error", (err) => reject(err));
    } catch (err) {
      reject(err);
    }
  });
}

module.exports = generatePdf;
