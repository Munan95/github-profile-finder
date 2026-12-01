import { useEffect } from "react";

const withProtocol = (url) => (/^https?:\/\//i.test(url) ? url : `https://${url}`);

const Row = ({ icon, label, children }) => (
  <p className="wrap-break-word">
    {icon} <span className="font-semibold">{label}:</span> {children}
  </p>
);

const ProfileModal = ({ user, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden"; // lock background scroll
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${user.name || user.login} profile`}
        className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 rounded-full p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex flex-col items-center text-center">
          <img
            src={user.avatar_url}
            alt={`${user.login} avatar`}
            className="h-24 w-24 rounded-full ring-2 ring-slate-200"
          />
          <h2 className="mt-3 text-2xl font-semibold text-slate-800">
            {user.name || user.login}
          </h2>
          <a
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-sky-700 hover:underline"
          >
            @{user.login}
          </a>
        </div>

        <div className="mt-5 flex justify-around rounded-lg bg-slate-50 py-3 text-center">
          {[
            ["Repos", user.public_repos],
            ["Followers", user.followers],
            ["Following", user.following],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-lg font-semibold text-slate-800">{value}</p>
              <p className="text-xs text-slate-500">{label}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-2 text-base text-slate-700">
          <Row label="Bio">{user.bio || "None"}</Row>
          <Row icon="📅" label="Joined GitHub">
            {new Date(user.created_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </Row>
          <Row icon="📍" label="Location">{user.location || "None"}</Row>
          <Row icon="🏢" label="Company">{user.company || "None"}</Row>
          <Row icon="🌐" label="Website">
            {user.blog ? (
              <a
                href={withProtocol(user.blog)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-700 hover:underline"
              >
                {user.blog}
              </a>
            ) : (
              "None"
            )}
          </Row>
          <Row icon="📧" label="Email">{user.email || "None"}</Row>
          <Row icon="🐦" label="X">{user.twitter_username || "None"}</Row>
          <Row label="Hireable">
            {user.hireable ? "Yes" : "Not hireable or info hidden"}
          </Row>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;