import { useState } from "react";
import Button from "./Button.jsx";

function ButtonDemo() {
  const [clickCount, setClickCount] = useState(0);

  return (
    <>
      <p className="supporting-copy">
        Nilai default tersedia, props dapat menggantinya.
      </p>
      <div className="button-demo-row">
        <Button onClick={() => setClickCount((count) => count + 1)} />
        <Button
          text="Simpan"
          color="#b4e56a"
          onClick={() => setClickCount((count) => count + 1)}
        />
      </div>
      <p className="click-feedback" aria-live="polite">
        Tombol diklik <strong>{clickCount}</strong> kali
      </p>
    </>
  );
}

export default ButtonDemo;
