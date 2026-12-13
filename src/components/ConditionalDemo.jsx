import { useState } from "react";

function ConditionalDemo() {
  const [isOnline, setIsOnline] = useState(true);
  const [notificationCount, setNotificationCount] = useState(2);

  if (!isOnline) {
    return (
      <div className="conditional-demo offline-panel">
        <p className="conditional-status status-offline">Kamu sedang offline</p>
        <p className="supporting-copy">Hubungkan kembali untuk melihat notifikasi.</p>
        <button
          className="text-action"
          type="button"
          onClick={() => setIsOnline(true)}
        >
          Hubungkan kembali →
        </button>
      </div>
    );
  }

  return (
    <div className="conditional-demo">
      <div className="conditional-row">
        <div>
          <span className="field-label">STATUS KONEKSI</span>
          <p className="conditional-status status-online">
            <span className="status-dot" /> Online
          </p>
        </div>
        <button
          className="outline-button"
          type="button"
          onClick={() => setIsOnline(false)}
        >
          Ubah status
        </button>
      </div>
      <div className="notification-box">
        <div>
          <span className="notification-icon" aria-hidden="true">✦</span>
          <span>Notifikasi</span>
        </div>
        {notificationCount > 0 ? (
          <span className="notification-badge">{notificationCount}</span>
        ) : (
          <span className="notification-empty">Tidak ada yang baru</span>
        )}
      </div>
      <button
        className="text-action"
        type="button"
        onClick={() =>
          setNotificationCount((count) => (count > 0 ? count - 1 : 2))
        }
      >
        {notificationCount > 0 ? "Baca satu notifikasi →" : "Buat notifikasi lagi →"}
      </button>
    </div>
  );
}

export default ConditionalDemo;
