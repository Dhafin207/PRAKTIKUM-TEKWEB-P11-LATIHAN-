const mahasiswa = [
  { id: 1, nama: "Andi Pratama", nilai: 88, initials: "AP" },
  { id: 2, nama: "Budi Santoso", nilai: 75, initials: "BS" },
  { id: 3, nama: "Citra Maharani", nilai: 92, initials: "CM" },
];

function StudentList() {
  return (
    <ul className="student-list">
      {mahasiswa.map((mhs, index) => (
        <li className="student-row" key={mhs.id}>
          <span className={`list-avatar avatar-${index + 1}`}>{mhs.initials}</span>
          <span className="student-name">{mhs.nama}</span>
          <span className="student-score">Nilai <strong>{mhs.nilai}</strong></span>
          {mhs.nilai >= 80 && <span className="honor-star" aria-label="Nilai baik">★</span>}
        </li>
      ))}
    </ul>
  );
}

export default StudentList;
