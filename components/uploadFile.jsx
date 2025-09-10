"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { X, Upload } from "lucide-react";

const UploadFiles = () => {
  const [files, setFiles] = useState([]);

  const onDrop = useCallback((acceptedFiles) => {
    const newFiles = acceptedFiles.map((file) => ({
      file,
      progress: 0,
      uploading: true,
    }));
    setFiles((prev) => [...prev, ...newFiles]);
    simulateUpload(newFiles);
  }, []);

  const simulateUpload = (newFiles) => {
    newFiles.forEach((f) => {
      const interval = setInterval(() => {
        setFiles((prev) =>
          prev.map((item) =>
            item.file.name === f.file.name
              ? {
                  ...item,
                  progress: Math.min(item.progress + 10, 100),
                  uploading: item.progress + 10 < 100,
                }
              : item
          )
        );
        if (f.progress >= 100) clearInterval(interval);
      }, 300);
    });
  };

  const removeFile = (name) => {
    setFiles((prev) => prev.filter((f) => f.file.name !== name));
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxSize: 1024 * 1024 * 1024, // 1 GB
  });

  return (
    <div className="w-full h-full">
      <div className="w-full bg-white p-6 rounded-xl border h-[88%]">
        <h1 className="text-2xl font-bold text-center mb-2">Upload Files</h1>
        <p className="text-gray-500 text-center mb-6">
          Upload your user-downloadable files.
        </p>

        {/* Dropzone */}
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition
            ${isDragActive ? "border-black bg-gray-100" : "border-gray-300"}`}
        >
          <input {...getInputProps()} />
          <Upload className="mx-auto mb-2" />
          <p className="text-gray-500">Drop your files here or browse</p>
          <p className="text-xs text-gray-400">Max file size up to 1 GB</p>
        </div>

        {/* Uploaded Files */}
        <div className="mt-4 space-y-3">
          {files.map((f) => (
            <div
              key={f.file.name}
              className="flex items-center justify-between bg-gray-100 p-3 rounded-xl shadow-sm"
            >
              <div className="flex-1">
                <p className="text-sm font-medium">{f.file.name}</p>
                <p className="text-xs text-gray-500">
                  {(f.file.size / (1024 * 1024)).toFixed(1)} MB
                </p>
                {f.uploading && (
                  <div className="h-1 bg-gray-300 rounded mt-1 overflow-hidden">
                    <div
                      className="h-1 bg-black transition-all duration-300"
                      style={{ width: `${f.progress}%` }}
                    />
                  </div>
                )}
              </div>
              <button onClick={() => removeFile(f.file.name)}>
                <X size={18} className="text-gray-500 hover:text-black" />
              </button>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
       
       
      </div>
    </div>
  );
};

export default UploadFiles;
