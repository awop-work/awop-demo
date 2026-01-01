import initialState from "../fixtures/initial-state.json";

export default function Home() {
  return (
    <main>
      <h1>{initialState.project.name}</h1>
      <p>Project: {initialState.project.id}</p>
      <h2>Members</h2>
      <ul>
        {initialState.members.map((member) => (
          <li key={member.id}>{member.name} — {member.role}</li>
        ))}
      </ul>
      <h2>Repository map</h2>
      <p>Version {initialState.map.version}: generated from the committed Git tree during seeding.</p>
      <p>Tasks: {initialState.tasks.length}</p>
    </main>
  );
}
