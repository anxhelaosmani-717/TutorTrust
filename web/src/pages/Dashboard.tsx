import { User } from "../api";
import Seal from "../components/Seal";

const panels = {
  student: [
    { title: "Find a tutor", text: "Search by course and compare tutors by their trust score.", sprint: "Sprint 2" },
    { title: "My sessions", text: "Your requested and upcoming sessions will show up here.", sprint: "Sprint 3" },
  ],
  tutor: [
    { title: "My courses", text: "Add a course you passed and upload your grade proof.", sprint: "Sprint 1" },
    { title: "Availability", text: "Publish the time slots when students can book you.", sprint: "Sprint 2" },
  ],
  admin: [
    { title: "Verification queue", text: "Approve or reject tutor course requests.", sprint: "Sprint 1" },
    { title: "Moderation", text: "Flagged reviews waiting for a decision.", sprint: "Sprint 4" },
  ],
};

export default function Dashboard({ user, onLogout }: { user: User; onLogout: () => void }) {
  const firstName = user.full_name.split(" ")[0];

  return (
    <div className="dash">
      <header className="topbar">
        <div className="brand small">
          <Seal size={30} />
          <span>TutorTrust</span>
        </div>
        <div className="who">
          <span className={`role-badge ${user.role}`}>{user.role}</span>
          <button className="ghost" onClick={onLogout}>Log out</button>
        </div>
      </header>

      <main>
        <h2>Hi, {firstName}</h2>
        <p className="muted">Nothing here yet, but it's coming.</p>

        <div className="panels">
          {panels[user.role].map((p) => (
            <article key={p.title} className="panel">
              <span className="sprint">{p.sprint}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
