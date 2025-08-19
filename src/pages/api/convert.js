import formidable from "formidable";
import fs from "fs";

export const config = {
  api: {
    bodyParser: false, // let formidable handle parsing
  },
};

export default async function handler(req, res) {
  if (req.method === "POST") {
    const form = formidable({ multiples: false });

    form.parse(req, async (err, fields, files) => {
      if (err) {
        return res.status(500).send("File upload error");
      }

      const filePath = files.file[0].filepath; // path to uploaded file
      const fileContent = fs.readFileSync(filePath, "utf8");

      // Convert only font-size px → rem
      const converted = fileContent.replace(
        /font-size:\s*([0-9.]+)px/g,
        (_, pxValue) => {
          const rem = (parseFloat(pxValue) / 16)
            .toFixed(4)
            .replace(/\.?0+$/, "");
          return `font-size: ${rem}rem`;
        }
      );

      res.setHeader("Content-Type", "text/plain");
      res.setHeader(
        "Content-Disposition",
        'attachment; filename="converted.scss"'
      );
      return res.send(converted);
    });
  } else {
    res.status(405).send("Method Not Allowed");
  }
}
