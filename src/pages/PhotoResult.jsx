import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const PhotoResult = () => {
  const navigate = useNavigate();
  const [photo, setPhoto] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("capturedPhoto");
    if (stored) setPhoto(stored);
  }, []);

  const handleDownload = () => {
    if (!photo) return;
    const link = document.createElement("a");
    link.href = photo;
    link.download = "employee-photo.jpg";
    link.click();
  };

  return (
    <div className="min-h-screen hero-gradient">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <button
          onClick={() => navigate("/camera")}
          className="text-sm text-slate-600 hover:text-slate-900"
        >
          Back to camera
        </button>

        <div className="mt-6 glass-card rounded-3xl p-8 shadow-soft">
          <div className="space-y-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-600">Photo Result</p>
              <h1 className="text-3xl font-semibold text-slate-900">Captured Image</h1>
              <p className="text-slate-500">Download or retake the captured photo.</p>
            </div>

            {photo ? (
              <img
                src={photo}
                alt="Captured employee"
                className="rounded-3xl border border-slate-200 w-full"
              />
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-6 text-center text-slate-500">
                No photo captured yet.
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleDownload}
                disabled={!photo}
                className="px-5 py-2 rounded-full bg-brand-600 text-white font-semibold shadow-soft hover:shadow-lift transition disabled:opacity-50"
              >
                Download Photo
              </button>
              <button
                onClick={() => navigate("/camera")}
                className="px-5 py-2 rounded-full border border-slate-200 text-slate-700 font-semibold hover:border-brand-300 hover:text-brand-700 transition"
              >
                Retake Photo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoResult;
