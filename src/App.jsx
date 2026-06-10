import "./App.css";

function App() {
  const employees = [
    {
      name: "Vinay kumar",
      role: "Frontend Developer",
      progress: 80,
    },
    {
      name: "Rahul Kumar",
      role: "UI Designer",
      progress: 60,
    },
    {
      name: "sunny",
      role: "HR Executive",
      progress: 100,
    },
  ];

  return (
    <div className="container">
      <div className="header">
        <h1>Employee Onboarding Tracker</h1>
        <p>Track onboarding progress of new employees</p>
      </div>

      <div className="summary">
        <div className="card">
          <h2>3</h2>
          <p>Total Employees</p>
        </div>

        <div className="card">
          <h2>2</h2>
          <p>In Progress</p>
        </div>

        <div className="card">
          <h2>1</h2>
          <p>Completed</p>
        </div>
      </div>

      <div className="employee-section">
        {employees.map((emp, index) => (
          <div className="employee-card" key={index}>
            <h3>{emp.name}</h3>
            <p>{emp.role}</p>

            <div className="progress-bar">
              <div
                className="progress"
                style={{ width: `${emp.progress}%` }}
              ></div>
            </div>

            <span>{emp.progress}% Completed</span>

            <ul>
              <li>✅ Documents Submitted</li>
              <li>✅ Account Created</li>
              <li>✅ Orientation Completed</li>
              <li>{emp.progress === 100 ? "✅" : "⬜"} Final Approval</li>
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;