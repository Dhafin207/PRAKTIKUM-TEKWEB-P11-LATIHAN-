import { useState } from "react";

function TemperatureInput({ value, onChange }) {
  return (
    <label className="temperature-field" htmlFor="temperature-celsius">
      <span>Celsius</span>
      <div className="temperature-input-wrap">
        <input
          id="temperature-celsius"
          type="number"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        <span>°C</span>
      </div>
    </label>
  );
}

function TemperatureDisplay({ celsius }) {
  const fahrenheit = (celsius * 9) / 5 + 32;

  return (
    <div className="temperature-result">
      <span className="result-icon" aria-hidden="true">♨</span>
      <div>
        <p>
          {celsius}°C <span>=</span> {fahrenheit.toFixed(1)}°F
        </p>
        {celsius >= 100 && <span className="boiling-note">Air mendidih!</span>}
      </div>
    </div>
  );
}

function TemperatureConverter() {
  const [celsius, setCelsius] = useState("0");
  const numericCelsius = Number(celsius);

  return (
    <div className="temperature-demo">
      <p className="supporting-copy">
        Parent menyimpan state Celsius, lalu meneruskan value dan callback ke child.
      </p>
      <div className="temperature-controls">
        <TemperatureInput
          value={celsius}
          onChange={setCelsius}
        />
        <span className="convert-arrow" aria-hidden="true">→</span>
        <div className="fahrenheit-preview">
          <span>Fahrenheit</span>
          <strong>{((numericCelsius * 9) / 5 + 32).toFixed(1)}°F</strong>
        </div>
      </div>
      <TemperatureDisplay celsius={numericCelsius} />
      <p className="code-hint">
        State bersama: <code>value</code> + <code>onChange</code> lewat props.
      </p>
    </div>
  );
}

export default TemperatureConverter;
