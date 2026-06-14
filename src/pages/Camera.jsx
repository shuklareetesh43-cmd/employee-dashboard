import { useCallback, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Webcam from "react-webcam";

const Camera = () => {
  const webcamRef = useRef(null);
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (!imageSrc) {
      setError("Unable to capture photo. Please allow camera access.");
      return;
    }
    localStorage.setItem("capturedPhoto", imageSrc);
    navigate("/photo");
  }, [navigate]);

  return (
    <div className="min-h-screen hero-gradient">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <button
          onClick={() => navigate(-1)}
          className="text-sm text-slate-600 hover:text-slate-900"
        >
          Back to details
        </button>

        <div className="mt-6 glass-card rounded-3xl p-8 shadow-soft">
          <div className="space-y-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-600">Camera</p>
              <h1 className="text-3xl font-semibold text-slate-900">Capture Employee Photo</h1>
              <p className="text-slate-500">Ensure adequate lighting before capturing.</p>
            </div>

            {error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <div className="rounded-3xl overflow-hidden border border-slate-200">
              <Webcam
                ref={webcamRef}
                audio={false}
                screenshotFormat="image/jpeg"
                className="w-full"
                videoConstraints={{ facingMode: "user" }}
              />
            </div>

            <button
              onClick={capture}
              className="px-5 py-2 rounded-full bg-brand-600 text-white font-semibold shadow-soft hover:shadow-lift transition"
            >
              Capture Photo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Camera;
