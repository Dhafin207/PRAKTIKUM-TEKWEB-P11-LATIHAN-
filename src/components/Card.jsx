function Card({ title, tag, children }) {
  return (
    <article className="demo-card">
      <div className="demo-card-heading">
        <div>
          {tag && <span className="card-tag">{tag}</span>}
          <h3>{title}</h3>
        </div>
        <span className="card-corner" aria-hidden="true">↗</span>
      </div>
      <div className="demo-card-body">{children}</div>
    </article>
  );
}

export default Card;
