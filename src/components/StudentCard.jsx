function StudentCard({ nama, nim, jurusan }) {
  return (
    <article className="student-card">
      <div className="student-avatar" aria-hidden="true">
        {nama.slice(0, 1)}
      </div>
      <div>
        <h4>{nama}</h4>
        <p>{nim} <span>·</span> {jurusan}</p>
      </div>
    </article>
  );
}

export default StudentCard;
