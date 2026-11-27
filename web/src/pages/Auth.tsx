import { FormEvent, useEffect, useState } from "react";
import { api, Role, User } from "../api";
import Seal from "../components/Seal";

const courses = ["Calculus I", "Data Structures", "Databases", "Physics I"];

interface Props {
  onAuth: (token: string, user: User) => void;
}

export default function Auth({ onAuth }: Props) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("student");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [i, setI] = useState(0);
  const course = courses[i];

  useEffect(() => {
    const timer = setInterval(() => setI((n) => (n + 1) % courses.length), 3000);
    return () => clearInterval(timer);
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res =
        mode === "login"
          ? await api.login(email, password)
          : await api.register({ email, password, fullName, role });
      onAuth(res.token, res.user);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth">
      <section className="auth-hero">
        <div className="brand">
          <Seal size={44} />
          <span>TutorTrust</span>
        </div>
        <h1>
          Learn <span className="course" key={course}>{course}</span> from someone who{" "}
          <em>already passed</em> it.
        </h1>
        <ul className="stamps">
          <li><b>Verified</b>grade checked by an admin</li>
          <li><b>Booked</b>no double bookings, ever</li>
          <li><b>Reviewed</b>only after a completed session</li>
        </ul>
      </section>

      <section className="auth-card">
        <div className="tabs">
          <button className={mode === "login" ? "on" : ""} onClick={() => setMode("login")}>Log in</button>
          <button className={mode === "register" ? "on" : ""} onClick={() => setMode("register")}>Sign up</button>
        </div>

        <form onSubmit={submit}>
          {mode === "register" && (
            <>
              <label>
                Full name
                <input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Ana Hoxha" required />
              </label>
              <div className="role-pick">
                {(["student", "tutor"] as Role[]).map((r) => (
                  <button type="button" key={r} className={role === r ? "on" : ""} onClick={() => setRole(r)}>
                    {r === "student" ? "I need help" : "I want to tutor"}
                  </button>
                ))}
              </div>
            </>
          )}
          <label>
            University e-mail
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@uni.edu.al" required />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required />
          </label>

          {error && <p className="error">{error}</p>}

          <button className="primary" disabled={busy}>
            {busy ? "Please wait..." : mode === "login" ? "Log in" : "Create account"}
          </button>
        </form>
      </section>
    </div>
  );
}
