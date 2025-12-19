import "./PasswordChecker.css";
import { useState } from "react";
import zxcvbn from "zxcvbn";

const PasswordChecker = () => {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const result = password ? zxcvbn(password) : null;
  const crackTimes = result?.crack_times_display;
  const score = result?.score ?? 0;
  const feedback = result?.feedback;
  const isCommon = result?.guesses < 10000;

  const strengthLabels = ["Very Weak", "Weak", "Fair", "Good", "Strong"];

  const rules = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    symbol: /[^a-zA-Z0-9]/.test(password),
  };

  return (
    <div className="password-wrapper">
      {/* Top Dark Bar */}
      <div className="top-bar">
        <span>🔐 Secure Password Analyzer</span>
      </div>

      {/* Accent Bar */}
      <div className="accent-bar">
        <h3>Test how strong your password really is</h3>
      </div>

      {/* Main Card */}
      <div className="card-container">
        <div className="password-card hacker">
          <h2 className="title">Evaluate Password Strength</h2>
          <p className="tip">
            Tip: Longer passwords with symbols are harder to crack.
          </p>

          <div className={`input-wrapper strength-${score}`}>
            <input
              type={show ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              autoFocus
              autoComplete="new-password"
              onCopy={(e) => !show && e.preventDefault()}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <label className="show-password">
            <input
              type="checkbox"
              checked={show}
              onChange={() => setShow(!show)}
            />
            Show password
          </label>

          {password && (
            <>
              {/* Strength meter */}
              <div className="strength-meter">
                <div
                  className={`strength-bar score-${score}`}
                  style={{ width: `${(score + 1) * 20}%` }}
                />
              </div>

              <p
                className="strength-text"
                role="status"
                aria-live="polite"
              >
                Strength: <strong>{strengthLabels[score]}</strong>
              </p>

      

              {/* Rules */}
              <ul className="rules">
                {[
                  ["At least 8 characters", rules.length],
                  ["Uppercase letter", rules.upper],
                  ["Lowercase letter", rules.lower],
                  ["Number", rules.number],
                  ["Symbol", rules.symbol],
                ].map(([text, pass], i) => (
                  <li key={i} className={pass ? "pass" : "fail"}>
                    <span className="icon">{pass ? "✔" : "✖"}</span>
                    {text}
                  </li>
                ))}
              </ul>

              {feedback?.suggestions?.length > 0 && (
                <ul className="suggestions">
                  {feedback.suggestions.map((s, i) => (
                    <li key={i}>💡 {s}</li>
                  ))}
                </ul>
              )}

              {/* Crack time */}
              <p className="crack-time">
                ⏱ Estimated time to crack:
                <br />
                <strong>
                  {crackTimes?.offline_fast_hashing_1e10_per_second}
                </strong>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PasswordChecker;
