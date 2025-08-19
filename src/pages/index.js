import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/convert", {
      method: "POST",
      body: formData,
    });

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "converted.scss";
    a.click();
  };

  return (
    <div className="container">
      <div className="card">
        <h1>PX → REM Converter</h1>
        <p>Upload your CSS/SCSS file and download it with rem values.</p>

        <label className="upload-box">
          <span>{file ? file.name : "Click or drag file here"}</span>
          <input
            type="file"
            accept=".css,.scss"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
        </label>

        <button
          onClick={handleUpload}
          disabled={!file}
          className={file ? "btn" : "btn disabled"}
        >
          Convert & Download
        </button>
      </div>
    </div>
  );
}
