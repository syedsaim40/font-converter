import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);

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

  // Drag & Drop handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>PX → REM Converter</h1>
        <p>Upload or drag your CSS/SCSS file and download it with rem values.</p>

        <form
          className={`upload-box ${dragActive ? "drag-active" : ""}`}
          onDragEnter={handleDrag}
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="file"
            accept=".css,.scss"
            id="fileInput"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="hidden-input"
          />
          <label htmlFor="fileInput" className="file_lable">
            <span>{file ? file.name : "Click or drag file here"}</span>
          </label>

          {dragActive && (
            <div
              className="drag-overlay"
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            ></div>
          )}
        </form>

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
