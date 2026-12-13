import { useState } from "react";

function UserStateDemo() {
  const [profile, setProfile] = useState({
    nama: "Andi",
    umur: 20,
    aktif: true,
    hobi: ["Coding", "Membaca"],
  });
  const [hobiBaru, setHobiBaru] = useState("");

  function addHobby(event) {
    event.preventDefault();
    const hobby = hobiBaru.trim();

    if (!hobby) return;

    setProfile((currentProfile) => ({
      ...currentProfile,
      hobi: [...currentProfile.hobi, hobby],
    }));
    setHobiBaru("");
  }

  return (
    <div className="profile-demo">
      <label className="field-label" htmlFor="profile-name">Nama profil</label>
      <input
        className="text-field"
        id="profile-name"
        value={profile.nama}
        onChange={(event) =>
          setProfile((currentProfile) => ({
            ...currentProfile,
            nama: event.target.value,
          }))
        }
      />
      <div className="profile-meta">
        <span>Umur: {profile.umur} tahun</span>
        <button
          className={`status-toggle${profile.aktif ? " is-active" : ""}`}
          type="button"
          aria-pressed={profile.aktif}
          onClick={() =>
            setProfile((currentProfile) => ({
              ...currentProfile,
              aktif: !currentProfile.aktif,
            }))
          }
        >
          <span />
          {profile.aktif ? "Aktif" : "Tidak aktif"}
        </button>
      </div>
      <div className="hobby-list" aria-label="Daftar hobi">
        {profile.hobi.map((hobi) => (
          <span className="hobby-chip" key={hobi}>{hobi}</span>
        ))}
      </div>
      <form className="hobby-form" onSubmit={addHobby}>
        <input
          className="text-field"
          aria-label="Hobi baru"
          placeholder="Tambah hobi"
          value={hobiBaru}
          onChange={(event) => setHobiBaru(event.target.value)}
        />
        <button className="small-action" type="submit" aria-label="Tambah hobi">
          +
        </button>
      </form>
    </div>
  );
}

export default UserStateDemo;
