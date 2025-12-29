import { useState, useEffect } from "react";
import { auth, db } from "./firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import {
  collection,
  addDoc,
  query,
  getDocs,
  where,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

import "./App.css";

function App() {
  const [screen, setScreen] = useState("landing"); // landing | auth | dashboard
  const [isLogin, setIsLogin] = useState(true);
  const [user, setUser] = useState(null);

  // Auth
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Issue form
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Open");
  const [assignedTo, setAssignedTo] = useState("");
  const [issues, setIssues] = useState([]);
  const [filterStatus, setFilterStatus] = useState("");
  const [filterPriority, setFilterPriority] = useState("");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u) setScreen("dashboard");
      else setScreen("landing");
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (user) fetchIssues();
  }, [user]);

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) await signInWithEmailAndPassword(auth, email, password);
      else await createUserWithEmailAndPassword(auth, email, password);
      setEmail("");
      setPassword("");
    } catch (err) {
      alert(err.message);
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  const fetchIssues = async () => {
    const q = query(collection(db, "issues"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    setIssues(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  };

  const submitIssue = async (e) => {
    e.preventDefault();

    if (status === "Done" && priority === "Open") {
      alert("Cannot move directly from Open to Done.");
      return;
    }

    // Check similar title
    const q = query(collection(db, "issues"), where("title", "==", title));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      const confirmAdd = window.confirm("A similar issue exists. Add anyway?");
      if (!confirmAdd) return;
    }

    await addDoc(collection(db, "issues"), {
      title,
      description,
      priority,
      status,
      assignedTo,
      createdAt: serverTimestamp(),
      createdBy: user.email,
    });

    alert("Issue submitted successfully!");
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setStatus("Open");
    setAssignedTo("");

    fetchIssues();
  };

  const filteredIssues = issues.filter((i) => {
    return (
      (filterStatus === "" || i.status === filterStatus) &&
      (filterPriority === "" || i.priority === filterPriority)
    );
  });

  /* ================= LANDING ================= */
  if (screen === "landing")
    return (
      <div className="page landing">
        <div className="center-box">
          <h1 className="main-heading">Smart Issue Board</h1>
          <p className="description">
            Smart Issue Board helps teams track, prioritize, and manage issues
            efficiently with authentication and real-time updates.
          </p>
          <div className="buttons">
            <button
              onClick={() => {
                setScreen("auth");
                setIsLogin(true);
              }}
            >
              Login
            </button>
            <button
              className="outline"
              onClick={() => {
                setScreen("auth");
                setIsLogin(false);
              }}
            >
              Signup
            </button>
          </div>
        </div>
      </div>
    );

  /* ================= AUTH ================= */
  if (screen === "auth")
    return (
      <div className="page auth">
        <div className="auth-card">
          <h2>{isLogin ? "Welcome Back" : "Create an Account"}</h2>
          <p>
            {isLogin
              ? "Login to access your dashboard."
              : "Signup to start tracking issues."}
          </p>
          <form onSubmit={handleAuth}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">{isLogin ? "Login" : "Signup"}</button>
          </form>
          <p className="switch" onClick={() => setIsLogin(!isLogin)}>
            {isLogin
              ? "New here? Create an account"
              : "Already have an account? Login"}
          </p>
          <button className="back-home" onClick={() => setScreen("landing")}>
            Back to Home
          </button>
        </div>
      </div>
    );

  /* ================= DASHBOARD ================= */
  return (
    <div className="page dashboard">
      <div className="dashboard-card">
        <div className="form-card">
          <h3>Report a New Issue</h3>
          <form onSubmit={submitIssue}>
            <label>Title</label>
            <input
              placeholder="Issue title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <label>Description</label>
            <textarea
              placeholder="Describe the issue"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
            <label>Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
            <label>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>Open</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>
            <label>Assign To (Email)</label>
            <input
              placeholder="Assign to..."
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
            />
            <button type="submit" className="submit-btn">
              Submit Issue
            </button>
          </form>
          <button className="danger" onClick={logout}>
            Logout
          </button>
        </div>

        <div className="issue-list">
          <h3>All Issues</h3>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="">All Status</option>
            <option>Open</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
          >
            <option value="">All Priority</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <ul>
            {filteredIssues.map((issue) => (
              <li key={issue.id}>
                <strong>{issue.title}</strong> - {issue.description} <br />
                <em>
                  Priority: {issue.priority} | Status: {issue.status} | Assigned
                  To: {issue.assignedTo || "Unassigned"} | Created By:{" "}
                  {issue.createdBy}
                </em>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
