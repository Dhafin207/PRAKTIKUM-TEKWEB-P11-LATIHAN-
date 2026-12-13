function Button({ text = "Klik Saya", color = "#7657e8", onClick }) {
  return (
    <button
      className="demo-button"
      style={{ "--button-color": color }}
      type="button"
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default Button;
