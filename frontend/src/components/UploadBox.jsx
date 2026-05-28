import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Bot,
  CheckCircle2,
  FileText,
  Image,
  Loader2,
  UploadCloud,
  X,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const UploadBox = ({ onUploadSuccess }) => {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const onDrop = useCallback((acceptedFiles) => {
    setFiles((prev) => [...prev, ...acceptedFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "image/*": [".png", ".jpg", ".jpeg"],
    },
    multiple: true,
  });

  const handleUpload = async () => {
    if (files.length === 0) {
      toast.error("Please select at least one file");
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();
      files.forEach((file) => {
        formData.append("documents", file);
      });

      const token = localStorage.getItem("travel_ai_token");

      const response = await axios.post(`${API_URL}/upload`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success(response.data?.message || "Itinerary generated");
      onUploadSuccess?.();
      setFiles([]);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white shadow-2xl">
      <div className="bg-gradient-to-r from-sky-500 to-indigo-600 p-6 text-white">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-sky-100">
              <Bot size={16} /> AI document processing
            </p>
            <h2 className="mt-2 text-3xl font-black">
              Upload travel documents
            </h2>
            <p className="mt-2 max-w-2xl text-sky-100">
              Upload PDFs or images. We extract text using OCR and generate an
              itinerary with Gemini AI.
            </p>
          </div>

          <div className="rounded-2xl bg-white/15 px-4 py-3 text-sm font-semibold backdrop-blur">
            PDF / PNG / JPG • Max 5 files
          </div>
        </div>
      </div>

      <div className="p-6">
        <div
          {...getRootProps()}
          className={`group cursor-pointer rounded-[1.5rem] border-2 border-dashed p-8 text-center transition-all ${
            isDragActive
              ? "border-sky-500 bg-sky-50"
              : "border-slate-200 bg-slate-50 hover:border-sky-400 hover:bg-sky-50/60"
          }`}
        >
          <input {...getInputProps()} />

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-white text-sky-600 shadow-lg transition group-hover:scale-105">
            <UploadCloud size={34} />
          </div>

          <h3 className="mt-5 text-2xl font-black text-slate-950">
            Drag & drop files here
          </h3>

          <p className="mt-2 text-slate-500">
            Or click to browse flight tickets, hotel confirmations, train/bus
            tickets, PDFs, or images.
          </p>
        </div>

        {files.length > 0 && (
          <div className="mt-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-bold text-slate-950">Selected files</h3>
              <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-700">
                {files.length} file{files.length > 1 ? "s" : ""}
              </span>
            </div>

            <div className="space-y-3">
              {files.map((file, index) => (
                <div
                  key={`${file.name}-${index}`}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                      {file.type.includes("image") ? <Image size={20} /> : <FileText size={20} />}
                    </div>

                    <div>
                      <p className="font-bold text-slate-900">{file.name}</p>
                      <p className="text-sm text-slate-500">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="rounded-xl bg-red-50 p-2 text-red-600 hover:bg-red-100"
                  >
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>

            {uploading && (
              <div className="mt-5 rounded-2xl border border-sky-100 bg-sky-50 p-4">
                <div className="flex items-center gap-3">
                  <Loader2 className="animate-spin text-sky-600" />
                  <div>
                    <p className="font-bold text-slate-900">
                      AI is analyzing your travel documents...
                    </p>
                    <p className="text-sm text-slate-500">
                      OCR extraction → Gemini itinerary generation → MongoDB save
                    </p>
                  </div>
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-sky-100">
                  <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-sky-500 to-indigo-500" />
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleUpload}
              disabled={uploading}
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 py-4 font-black text-white shadow-lg shadow-sky-500/20 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {uploading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Generating itinerary...
                </>
              ) : (
                <>
                  <CheckCircle2 size={20} />
                  Generate AI Itinerary
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadBox;
