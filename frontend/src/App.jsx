import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

const UploadCloudIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
    <path d="M12 12v9" />
    <path d="m16 16-4-4-4 4" />
  </svg>
);

const ImageIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  </svg>
);

const XIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

export default function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [resultUrl, setResultUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
      if (resultUrl) URL.revokeObjectURL(resultUrl);
    };
  }, [preview, resultUrl]);

  useEffect(() => {
    if (!error) return;
    const t = setTimeout(() => setError(null), 3000);
    return () => clearTimeout(t);
  }, [error]);

  const handleFileChange = (e) => {
    const file = e?.target?.files?.[0] ?? null;
    if (!file) return;
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setError("Format file tidak didukung. Harap unggah JPG atau PNG.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Ukuran file terlalu besar. Maksimum 5MB.");
      return;
    }
    if (preview) {
      URL.revokeObjectURL(preview);
    }
    setImage(file);
    setPreview(URL.createObjectURL(file));
    if (resultUrl) {
      URL.revokeObjectURL(resultUrl);
      setResultUrl(null);
    }
  };

  const handleUpload = async () => {
    if (!image) return;
    setLoading(true);
    setError(null);
    if (resultUrl) {
      URL.revokeObjectURL(resultUrl);
      setResultUrl(null);
    }

    const formData = new FormData();
    formData.append("image", image);

    try {
      const res = await axios.post("http://localhost:5000/pca", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
        timeout: 120000,
      });
      const blob = res.data instanceof Blob ? res.data : new Blob([res.data]);
      const url = URL.createObjectURL(blob);
      setResultUrl(url);
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Gagal memproses gambar. Server mungkin bermasalah.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const clearSelection = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }
    if (resultUrl) {
      URL.revokeObjectURL(resultUrl);
    }
    setImage(null);
    setPreview(null);
    setResultUrl(null);
    if (inputRef.current) inputRef.current.value = null;
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 text-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-white/60 rounded-full blur-[90px]" />
        <div className="absolute top-36 right-0 w-80 h-80 bg-blue-200/50 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-blue-300/40 rounded-full blur-[110px]" />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-5 backdrop-blur-xl bg-white/30 border border-white/40 shadow-2xl rounded-3xl p-8 text-gray-800"
        >
          <h2 className="text-3xl font-semibold mb-4">1. Upload Gambar</h2>
          <p className="text-sm text-gray-700 mb-6 leading-relaxed">
            Sistem ini menggunakan PCA untuk mengompres dan merekonstruksi
            gambar dengan kualitas optimal.
          </p>

          <label
            htmlFor="fileInput"
            className={`flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-2xl cursor-pointer transition ${
              preview
                ? "border-blue-400/60"
                : "border-gray-300 hover:border-blue-400/40 hover:bg-white/40"
            }`}
          >
            <AnimatePresence>
              {preview ? (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative w-full h-full p-3"
                >
                  <img
                    src={preview}
                    alt="preview"
                    className="object-contain w-full h-full rounded-xl"
                  />
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      clearSelection();
                    }}
                    aria-label="Hapus pilihan"
                    className="absolute top-2 right-2 p-1.5 bg-white/60 backdrop-blur-md rounded-full hover:bg-white/80"
                  >
                    <XIcon className="w-5 h-5 text-gray-700" />
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center text-gray-600"
                >
                  <UploadCloudIcon className="h-16 w-16 mx-auto mb-4 text-blue-500" />
                  <p className="font-medium text-lg">
                    Klik atau drag gambar ke sini
                  </p>
                  <p className="text-sm text-gray-500">
                    PNG atau JPG (Max 5MB)
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
            <input
              ref={inputRef}
              id="fileInput"
              type="file"
              accept="image/png, image/jpeg"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          <button
            onClick={handleUpload}
            disabled={loading || !image}
            aria-disabled={loading || !image}
            className={`mt-8 w-full py-4 rounded-xl text-lg font-semibold shadow-xl transition-all ${
              loading || !image
                ? "bg-white/40 cursor-not-allowed text-gray-500"
                : "bg-blue-500 hover:bg-blue-600 text-white"
            }`}
          >
            {loading ? "Memproses..." : "Kompres & Proses PCA"}
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-7 backdrop-blur-xl bg-white/30 border border-white/40 shadow-2xl rounded-3xl p-8 text-gray-800"
        >
          <h2 className="text-3xl font-semibold mb-4">2. Hasil Kompresi</h2>

          <div className="w-full h-[32rem] bg-white/50 rounded-2xl border border-gray-300 flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-4 text-blue-500"
                >
                  <div className="w-16 h-16 border-4 border-blue-300 border-t-blue-500 rounded-full animate-spin" />
                  <span className="text-lg">Memproses PCA...</span>
                </motion.div>
              )}

              {!loading && resultUrl && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full p-4"
                >
                  <img
                    src={resultUrl}
                    alt="hasil pca"
                    className="object-contain w-full h-full rounded-xl"
                  />
                </motion.div>
              )}

              {!loading && !resultUrl && (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-gray-600 text-center"
                >
                  <ImageIcon className="h-24 w-24 mx-auto mb-4 text-gray-500" />
                  <p className="text-xl font-medium">
                    Hasil akan tampil di sini
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {resultUrl && !loading && (
            <motion.a
              href={resultUrl}
              download="compressed-image.jpg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 block text-center bg-green-500 hover:bg-green-600 py-3 rounded-xl font-semibold shadow-lg"
              rel="noreferrer"
            >
              Download Hasil
            </motion.a>
          )}
        </motion.div>
      </main>

      <AnimatePresence>
        {error && (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 p-4 max-w-sm bg-red-600/80 backdrop-blur-xl text-white rounded-2xl shadow-2xl border border-red-400/30"
          >
            <div className="flex items-start">
              <span className="font-semibold">Error!</span>
              <button
                onClick={() => setError(null)}
                className="ml-auto text-white/70 hover:text-white"
                aria-label="tutup"
              >
                <XIcon className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm mt-1">{error}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
