  import { useState } from "react";

  // ── Mock Data ──────────────────────────────────────────────────────────────
  const BOOKS = [
    { id: 1, title: "Clean Code", author: "Robert C. Martin", genre: "Technology", status: "Available", year: 2008, copies: 3 },
    { id: 2, title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Fiction", status: "Borrowed", year: 1925, copies: 2 },
    { id: 3, title: "Sapiens", author: "Yuval Noah Harari", genre: "History", status: "Available", year: 2011, copies: 5 },
    { id: 4, title: "Design Patterns", author: "Gang of Four", genre: "Technology", status: "Reserved", year: 1994, copies: 1 },
    { id: 5, title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Fiction", status: "Available", year: 1960, copies: 4 },
    { id: 6, title: "Atomic Habits", author: "James Clear", genre: "Self-Help", status: "Borrowed", year: 2018, copies: 6 },
    { id: 7, title: "1984", author: "George Orwell", genre: "Fiction", status: "Available", year: 1949, copies: 3 },
    { id: 8, title: "The Pragmatic Programmer", author: "Hunt & Thomas", genre: "Technology", status: "Available", year: 1999, copies: 2 },
  ];

  const MEMBERS = [
    { id: "S-001", name: "Maria Santos", type: "Student", borrowed: 2, due: "May 25, 2026" },
    { id: "S-002", name: "Juan dela Cruz", type: "Student", borrowed: 1, due: "May 28, 2026" },
    { id: "F-001", name: "Prof. Reyes", type: "Faculty", borrowed: 3, due: "Jun 10, 2026" },
    { id: "S-003", name: "Ana Lim", type: "Student", borrowed: 0, due: "—" },
  ];

  const STATS = [
    { label: "Total Books", value: 847, icon: "📚", color: "#2563eb", bg: "#eff6ff" },
    { label: "Borrowed", value: 124, icon: "📖", color: "#d97706", bg: "#fffbeb" },
    { label: "Available", value: 691, icon: "✅", color: "#059669", bg: "#ecfdf5" },
    { label: "Members", value: 312, icon: "👥", color: "#7c3aed", bg: "#f5f3ff" },
  ];

  const NAV_ITEMS = [
    { id: "dashboard", label: "Dashboard", icon: "⊞" },
    { id: "books", label: "Books", icon: "📚" },
    { id: "members", label: "Members", icon: "👥" },
    { id: "borrow", label: "Borrow / Return", icon: "↔" },
    { id: "reports", label: "Reports", icon: "📊" },
  ];

  // ── Helpers ────────────────────────────────────────────────────────────────
  const StatusBadge = ({ status }) => {
    const map = {
      Available: { bg: "#d1fae5", color: "#065f46" },
      Borrowed:  { bg: "#fef3c7", color: "#92400e" },
      Reserved:  { bg: "#e0e7ff", color: "#3730a3" },
    };
    const s = map[status] || { bg: "#f3f4f6", color: "#374151" };
    return (
      <span style={{
        padding: "2px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600,
        background: s.bg, color: s.color,
      }}>
        {status}
      </span>
    );
  };

  // ── Sidebar ────────────────────────────────────────────────────────────────
  const Sidebar = ({ active, onNav, collapsed }) => (
    <aside style={{
      width: collapsed ? 64 : 220, minHeight: "100vh",
      background: "linear-gradient(160deg,#1e3a5f 0%,#0f2340 100%)",
      display: "flex", flexDirection: "column", transition: "width .3s",
      position: "fixed", top: 0, left: 0, zIndex: 100, overflow: "hidden",
    }}>
      {/* Logo */}
      <div style={{
        padding: collapsed ? "22px 0" : "22px 20px", display: "flex",
        alignItems: "center", gap: 10, borderBottom: "1px solid rgba(255,255,255,.1)",
        justifyContent: collapsed ? "center" : "flex-start",
      }}>
        <span style={{ fontSize: 26 }}>📘</span>
        {!collapsed && (
          <div>
            <div style={{ color: "#fff", fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 15, letterSpacing: .4 }}>
              LibraSys
            </div>
            <div style={{ color: "#93c5fd", fontSize: 10, letterSpacing: 1 }}>LIBRARY SYSTEM</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "16px 0" }}>
        {NAV_ITEMS.map(item => (
          <button key={item.id} onClick={() => onNav(item.id)} style={{
            display: "flex", alignItems: "center",
            gap: 12, width: "100%", padding: collapsed ? "12px 0" : "12px 20px",
            justifyContent: collapsed ? "center" : "flex-start",
            background: active === item.id ? "rgba(255,255,255,.12)" : "transparent",
            border: "none", cursor: "pointer",
            borderLeft: active === item.id ? "3px solid #60a5fa" : "3px solid transparent",
            transition: "all .2s",
          }}>
            <span style={{ fontSize: 18 }}>{item.icon}</span>
            {!collapsed && (
              <span style={{
                color: active === item.id ? "#fff" : "#93c5fd",
                fontFamily: "'Trebuchet MS', sans-serif", fontSize: 14,
                fontWeight: active === item.id ? 600 : 400,
              }}>
                {item.label}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div style={{
          padding: "16px 20px", borderTop: "1px solid rgba(255,255,255,.1)",
          color: "#60a5fa", fontSize: 11,
        }}>
          CvSU Library v1.0
        </div>
      )}
    </aside>
  );

  // ── Header ─────────────────────────────────────────────────────────────────
  const Header = ({ page, onToggle, search, setSearch }) => (
    <header style={{
      height: 60, background: "#fff", borderBottom: "1px solid #e5e7eb",
      display: "flex", alignItems: "center", padding: "0 24px",
      gap: 16, position: "sticky", top: 0, zIndex: 50,
      boxShadow: "0 1px 4px rgba(0,0,0,.06)",
    }}>
      <button onClick={onToggle} style={{
        background: "none", border: "none", cursor: "pointer",
        fontSize: 20, color: "#374151", padding: 4, borderRadius: 6,
      }}>☰</button>
      <div style={{ fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 17, color: "#1e3a5f" }}>
        {NAV_ITEMS.find(n => n.id === page)?.label || "Library System"}
      </div>
      {/* Search */}
      <div style={{
        marginLeft: "auto", display: "flex", alignItems: "center",
        background: "#f3f4f6", borderRadius: 8, padding: "6px 14px", gap: 8, width: 240,
      }}>
        <span style={{ color: "#9ca3af" }}>🔍</span>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search books, members…"
          style={{
            border: "none", background: "transparent", outline: "none",
            fontSize: 13, color: "#374151", width: "100%",
            fontFamily: "'Trebuchet MS', sans-serif",
          }}
        />
      </div>
      {/* Avatar */}
      <div style={{
        width: 36, height: 36, borderRadius: "50%",
        background: "linear-gradient(135deg,#2563eb,#7c3aed)",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer",
      }}>A</div>
    </header>
  );

  // ── Dashboard Page ─────────────────────────────────────────────────────────
  const DashboardPage = () => (
    <div>
      <div style={{ marginBottom: 24, color: "#6b7280", fontFamily: "'Trebuchet MS',sans-serif", fontSize: 14 }}>
        Welcome back, Admin! Here's today's library overview.
      </div>

      {/* Stat Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 16, marginBottom: 28 }}>
        {STATS.map(s => (
          <div key={s.label} style={{
            background: "#fff", borderRadius: 12, padding: "20px 22px",
            boxShadow: "0 1px 6px rgba(0,0,0,.07)", display: "flex",
            alignItems: "center", gap: 16, borderTop: `3px solid ${s.color}`,
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: 12,
              background: s.bg, display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: 22,
            }}>{s.icon}</div>
            <div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#111827", fontFamily: "'Georgia',serif" }}>
                {s.value.toLocaleString()}
              </div>
              <div style={{ fontSize: 12, color: "#6b7280", fontFamily: "'Trebuchet MS',sans-serif" }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent + Overdue */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Recent Transactions */}
        <div style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0 1px 6px rgba(0,0,0,.07)" }}>
          <h3 style={{ margin: "0 0 16px", fontFamily: "'Georgia',serif", color: "#1e3a5f", fontSize: 15 }}>
            Recent Transactions
          </h3>
          {[
            { name: "Maria Santos", book: "Atomic Habits", action: "Borrowed", time: "2 hrs ago" },
            { name: "Juan dela Cruz", book: "1984", action: "Returned", time: "4 hrs ago" },
            { name: "Prof. Reyes", book: "Design Patterns", action: "Borrowed", time: "Yesterday" },
          ].map((t, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "10px 0", borderBottom: i < 2 ? "1px solid #f3f4f6" : "none",
            }}>
              <div style={{
                width: 34, height: 34, borderRadius: "50%",
                background: t.action === "Borrowed" ? "#eff6ff" : "#ecfdf5",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16,
              }}>{t.action === "Borrowed" ? "📤" : "📥"}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{t.name}</div>
                <div style={{ fontSize: 12, color: "#6b7280" }}>{t.book}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <StatusBadge status={t.action === "Borrowed" ? "Borrowed" : "Available"} />
                <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 2 }}>{t.time}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Overdue */}
        <div style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0 1px 6px rgba(0,0,0,.07)" }}>
          <h3 style={{ margin: "0 0 16px", fontFamily: "'Georgia',serif", color: "#1e3a5f", fontSize: 15 }}>
            Overdue Books ⚠️
          </h3>
          {[
            { member: "Carlos Tan", book: "Clean Code", days: 5 },
            { member: "Lisa Gomez", book: "Sapiens", days: 3 },
            { member: "Mark Reyes", book: "The Great Gatsby", days: 1 },
          ].map((o, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "10px 0", borderBottom: i < 2 ? "1px solid #f3f4f6" : "none",
            }}>
              <div style={{
                width: 34, height: 34, borderRadius: "50%",
                background: "#fef2f2",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16,
              }}>⏰</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{o.member}</div>
                <div style={{ fontSize: 12, color: "#6b7280" }}>{o.book}</div>
              </div>
              <span style={{
                background: "#fef2f2", color: "#b91c1c",
                padding: "2px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600,
              }}>{o.days}d overdue</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ── Books Page (Table) ─────────────────────────────────────────────────────
  const BooksPage = ({ search }) => {
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ title: "", author: "", genre: "", year: "", copies: "" });

    const filtered = BOOKS.filter(b =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()) ||
      b.genre.toLowerCase().includes(search.toLowerCase())
    );

    const handleSubmit = () => {
      alert(`📘 Book "${form.title}" added successfully! (UI Demo)`);
      setShowForm(false);
      setForm({ title: "", author: "", genre: "", year: "", copies: "" });
    };

    const TH = ({ children }) => (
      <th style={{
        padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 600,
        color: "#6b7280", textTransform: "uppercase", letterSpacing: .5,
        background: "#f9fafb", borderBottom: "1px solid #e5e7eb",
        fontFamily: "'Trebuchet MS',sans-serif",
      }}>{children}</th>
    );

    return (
      <div>
        {/* Toolbar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
          <div style={{ color: "#6b7280", fontSize: 14, fontFamily: "'Trebuchet MS',sans-serif" }}>
            {filtered.length} books found
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => alert("Export CSV — UI Demo")} style={{
              padding: "8px 16px", border: "1px solid #d1d5db", borderRadius: 8,
              background: "#fff", cursor: "pointer", fontSize: 13, color: "#374151",
              fontFamily: "'Trebuchet MS',sans-serif",
            }}>⬇ Export</button>
            <button onClick={() => setShowForm(!showForm)} style={{
              padding: "8px 18px", background: "#2563eb", color: "#fff",
              border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13,
              fontWeight: 600, fontFamily: "'Trebuchet MS',sans-serif",
            }}>+ Add Book</button>
          </div>
        </div>

        {/* Add Book Form */}
        {showForm && (
          <div style={{
            background: "#fff", borderRadius: 12, padding: 24, marginBottom: 20,
            boxShadow: "0 1px 8px rgba(0,0,0,.1)", border: "1px solid #e0e7ff",
          }}>
            <h3 style={{ margin: "0 0 18px", fontFamily: "'Georgia',serif", color: "#1e3a5f" }}>Add New Book</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { label: "Book Title", key: "title", placeholder: "e.g. The Alchemist" },
                { label: "Author", key: "author", placeholder: "e.g. Paulo Coelho" },
                { label: "Genre", key: "genre", placeholder: "e.g. Fiction" },
                { label: "Year Published", key: "year", placeholder: "e.g. 1988" },
                { label: "Number of Copies", key: "copies", placeholder: "e.g. 3" },
              ].map(f => (
                <div key={f.key} style={{ gridColumn: f.key === "title" ? "1 / -1" : undefined }}>
                  <label style={{
                    display: "block", fontSize: 12, fontWeight: 600, color: "#374151",
                    marginBottom: 6, fontFamily: "'Trebuchet MS',sans-serif",
                  }}>{f.label}</label>
                  <input
                    value={form[f.key]}
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    placeholder={f.placeholder}
                    style={{
                      width: "100%", padding: "9px 12px", border: "1px solid #d1d5db",
                      borderRadius: 8, fontSize: 13, outline: "none",
                      fontFamily: "'Trebuchet MS',sans-serif", boxSizing: "border-box",
                      color: "#111827",
                    }}
                  />
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
              <button onClick={handleSubmit} style={{
                padding: "9px 22px", background: "#2563eb", color: "#fff",
                border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13,
                fontWeight: 600, fontFamily: "'Trebuchet MS',sans-serif",
              }}>Save Book</button>
              <button onClick={() => setShowForm(false)} style={{
                padding: "9px 18px", background: "#f3f4f6", color: "#374151",
                border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13,
                fontFamily: "'Trebuchet MS',sans-serif",
              }}>Cancel</button>
            </div>
          </div>
        )}

        {/* Table */}
        <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 1px 6px rgba(0,0,0,.07)", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <TH>#</TH><TH>Title</TH><TH>Author</TH><TH>Genre</TH>
                <TH>Year</TH><TH>Copies</TH><TH>Status</TH><TH>Actions</TH>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: "center", padding: 40, color: "#9ca3af", fontSize: 14 }}>
                    📭 No books found matching your search.
                  </td>
                </tr>
              ) : filtered.map((b, i) => (
                <tr key={b.id} style={{ borderBottom: "1px solid #f3f4f6" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#f9fafb"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  <td style={{ padding: "12px 14px", fontSize: 13, color: "#9ca3af" }}>{b.id}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 600, color: "#111827" }}>{b.title}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13, color: "#374151" }}>{b.author}</td>
                  <td style={{ padding: "12px 14px" }}>
                    <span style={{
                      background: "#f3f4f6", color: "#374151", fontSize: 12,
                      padding: "2px 8px", borderRadius: 6,
                    }}>{b.genre}</span>
                  </td>
                  <td style={{ padding: "12px 14px", fontSize: 13, color: "#374151" }}>{b.year}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13, color: "#374151", textAlign: "center" }}>{b.copies}</td>
                  <td style={{ padding: "12px 14px" }}><StatusBadge status={b.status} /></td>
                  <td style={{ padding: "12px 14px" }}>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button onClick={() => alert(`Edit "${b.title}" — UI Demo`)} style={{
                        padding: "4px 10px", border: "1px solid #d1d5db", borderRadius: 6,
                        background: "#fff", cursor: "pointer", fontSize: 12, color: "#374151",
                      }}>✏️ Edit</button>
                      <button onClick={() => alert(`Delete "${b.title}" — UI Demo`)} style={{
                        padding: "4px 10px", border: "1px solid #fecaca", borderRadius: 6,
                        background: "#fff", cursor: "pointer", fontSize: 12, color: "#dc2626",
                      }}>🗑</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  // ── Members Page ───────────────────────────────────────────────────────────
  const MembersPage = ({ search }) => {
    const [showForm, setShowForm] = useState(false);
    const filtered = MEMBERS.filter(m =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.id.toLowerCase().includes(search.toLowerCase())
    );

    return (
      <div>
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 18 }}>
          <button onClick={() => setShowForm(!showForm)} style={{
            padding: "8px 18px", background: "#7c3aed", color: "#fff",
            border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13,
            fontWeight: 600, fontFamily: "'Trebuchet MS',sans-serif",
          }}>+ Register Member</button>
        </div>

        {showForm && (
          <div style={{
            background: "#fff", borderRadius: 12, padding: 24, marginBottom: 20,
            boxShadow: "0 1px 8px rgba(0,0,0,.1)", border: "1px solid #ede9fe",
          }}>
            <h3 style={{ margin: "0 0 18px", fontFamily: "'Georgia',serif", color: "#1e3a5f" }}>Register New Member</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {["Full Name", "Student/Faculty ID", "Email Address", "Contact Number"].map(f => (
                <div key={f}>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 6, fontFamily: "'Trebuchet MS',sans-serif" }}>{f}</label>
                  <input placeholder={`Enter ${f.toLowerCase()}`} style={{
                    width: "100%", padding: "9px 12px", border: "1px solid #d1d5db",
                    borderRadius: 8, fontSize: 13, outline: "none",
                    fontFamily: "'Trebuchet MS',sans-serif", boxSizing: "border-box",
                  }} />
                </div>
              ))}
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 6, fontFamily: "'Trebuchet MS',sans-serif" }}>Member Type</label>
                <select style={{
                  width: "100%", padding: "9px 12px", border: "1px solid #d1d5db",
                  borderRadius: 8, fontSize: 13, outline: "none", fontFamily: "'Trebuchet MS',sans-serif",
                }}>
                  <option>Student</option>
                  <option>Faculty</option>
                  <option>Staff</option>
                </select>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
              <button onClick={() => { alert("Member registered! (UI Demo)"); setShowForm(false); }} style={{
                padding: "9px 22px", background: "#7c3aed", color: "#fff",
                border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13,
                fontWeight: 600, fontFamily: "'Trebuchet MS',sans-serif",
              }}>Register</button>
              <button onClick={() => setShowForm(false)} style={{
                padding: "9px 18px", background: "#f3f4f6", color: "#374151",
                border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13,
                fontFamily: "'Trebuchet MS',sans-serif",
              }}>Cancel</button>
            </div>
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 16 }}>
          {filtered.map(m => (
            <div key={m.id} style={{
              background: "#fff", borderRadius: 12, padding: 20,
              boxShadow: "0 1px 6px rgba(0,0,0,.07)",
              borderTop: `3px solid ${m.type === "Faculty" ? "#7c3aed" : "#2563eb"}`,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: "50%",
                  background: m.type === "Faculty" ? "linear-gradient(135deg,#7c3aed,#a78bfa)" : "linear-gradient(135deg,#2563eb,#60a5fa)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontWeight: 700, fontSize: 18,
                }}>{m.name[0]}</div>
                <div>
                  <div style={{ fontWeight: 700, color: "#111827", fontSize: 14 }}>{m.name}</div>
                  <div style={{ fontSize: 12, color: "#6b7280" }}>{m.id}</div>
                </div>
                <span style={{
                  marginLeft: "auto", fontSize: 11, padding: "2px 8px",
                  borderRadius: 12, fontWeight: 600,
                  background: m.type === "Faculty" ? "#f5f3ff" : "#eff6ff",
                  color: m.type === "Faculty" ? "#7c3aed" : "#2563eb",
                }}>{m.type}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#374151" }}>
                <span>📚 {m.borrowed} book{m.borrowed !== 1 ? "s" : ""} borrowed</span>
                <span style={{ color: m.due !== "—" ? "#d97706" : "#6b7280", fontSize: 12 }}>
                  Due: {m.due}
                </span>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                <button onClick={() => alert(`View ${m.name}'s record — UI Demo`)} style={{
                  flex: 1, padding: "7px 0", border: "1px solid #d1d5db", borderRadius: 8,
                  background: "#fff", cursor: "pointer", fontSize: 12, color: "#374151",
                }}>View</button>
                <button onClick={() => alert(`Edit ${m.name} — UI Demo`)} style={{
                  flex: 1, padding: "7px 0", border: "none", borderRadius: 8,
                  background: "#eff6ff", cursor: "pointer", fontSize: 12, color: "#2563eb", fontWeight: 600,
                }}>Edit</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ── Borrow/Return Page ─────────────────────────────────────────────────────
  const BorrowPage = () => {
    const [tab, setTab] = useState("borrow");

    return (
      <div>
        <div style={{ display: "flex", gap: 0, marginBottom: 24, background: "#f3f4f6", borderRadius: 10, padding: 4, width: "fit-content" }}>
          {["borrow", "return"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: "8px 28px", border: "none", borderRadius: 8, cursor: "pointer",
              background: tab === t ? "#fff" : "transparent",
              color: tab === t ? "#2563eb" : "#6b7280",
              fontWeight: tab === t ? 700 : 400, fontSize: 14,
              boxShadow: tab === t ? "0 1px 4px rgba(0,0,0,.1)" : "none",
              fontFamily: "'Trebuchet MS',sans-serif", textTransform: "capitalize",
            }}>{tab === t && (t === "borrow" ? "📤 " : "📥 ")}{t.charAt(0).toUpperCase() + t.slice(1)} Book</button>
          ))}
        </div>

        <div style={{ background: "#fff", borderRadius: 12, padding: 28, boxShadow: "0 1px 6px rgba(0,0,0,.07)", maxWidth: 560 }}>
          <h3 style={{ margin: "0 0 20px", fontFamily: "'Georgia',serif", color: "#1e3a5f" }}>
            {tab === "borrow" ? "📤 Borrow a Book" : "📥 Return a Book"}
          </h3>
          {[
            { label: "Member ID", placeholder: "e.g. S-001" },
            { label: tab === "borrow" ? "Book Title or ID" : "Book ID / Barcode", placeholder: tab === "borrow" ? "Search book title…" : "Scan or enter book ID" },
            ...(tab === "borrow" ? [{ label: "Due Date", placeholder: "e.g. June 5, 2026" }] : []),
            ...(tab === "return" ? [{ label: "Return Condition", placeholder: "Good / Damaged / Lost" }] : []),
          ].map(f => (
            <div key={f.label} style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 6, fontFamily: "'Trebuchet MS',sans-serif" }}>{f.label}</label>
              <input placeholder={f.placeholder} style={{
                width: "100%", padding: "10px 14px", border: "1px solid #d1d5db",
                borderRadius: 8, fontSize: 13, outline: "none",
                fontFamily: "'Trebuchet MS',sans-serif", boxSizing: "border-box",
              }} />
            </div>
          ))}
          <button onClick={() => alert(`${tab === "borrow" ? "Book borrowed" : "Book returned"} successfully! (UI Demo)`)} style={{
            width: "100%", padding: "11px 0",
            background: tab === "borrow" ? "#2563eb" : "#059669",
            color: "#fff", border: "none", borderRadius: 8,
            cursor: "pointer", fontSize: 14, fontWeight: 700,
            fontFamily: "'Trebuchet MS',sans-serif",
          }}>
            {tab === "borrow" ? "📤 Confirm Borrow" : "📥 Confirm Return"}
          </button>
        </div>
      </div>
    );
  };

  // ── Reports Page ───────────────────────────────────────────────────────────
  const ReportsPage = () => (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Total Borrows This Month", value: 48, icon: "📤", color: "#2563eb" },
          { label: "Total Returns", value: 39, icon: "📥", color: "#059669" },
          { label: "Overdue Books", value: 9, icon: "⏰", color: "#dc2626" },
          { label: "New Members", value: 12, icon: "👤", color: "#7c3aed" },
        ].map(r => (
          <div key={r.label} style={{
            background: "#fff", borderRadius: 12, padding: 20,
            boxShadow: "0 1px 6px rgba(0,0,0,.07)",
          }}>
            <div style={{ fontSize: 26, marginBottom: 8 }}>{r.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: r.color, fontFamily: "'Georgia',serif" }}>{r.value}</div>
            <div style={{ fontSize: 12, color: "#6b7280", fontFamily: "'Trebuchet MS',sans-serif" }}>{r.label}</div>
          </div>
        ))}
      </div>
      <div style={{ background: "#fff", borderRadius: 12, padding: 24, boxShadow: "0 1px 6px rgba(0,0,0,.07)" }}>
        <h3 style={{ margin: "0 0 16px", fontFamily: "'Georgia',serif", color: "#1e3a5f" }}>Most Borrowed Books</h3>
        {[
          { title: "Atomic Habits", count: 18, pct: 90 },
          { title: "Sapiens", count: 14, pct: 70 },
          { title: "Clean Code", count: 11, pct: 55 },
          { title: "1984", count: 8, pct: 40 },
          { title: "The Great Gatsby", count: 6, pct: 30 },
        ].map((b, i) => (
          <div key={i} style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
              <span style={{ color: "#111827", fontWeight: 600 }}>{b.title}</span>
              <span style={{ color: "#6b7280" }}>{b.count} borrows</span>
            </div>
            <div style={{ background: "#f3f4f6", borderRadius: 4, height: 8 }}>
              <div style={{
                width: `${b.pct}%`, height: "100%", borderRadius: 4,
                background: "linear-gradient(90deg,#2563eb,#60a5fa)",
              }} />
            </div>
          </div>
        ))}
        <button onClick={() => alert("Export Report — UI Demo")} style={{
          marginTop: 16, padding: "9px 20px", border: "1px solid #d1d5db",
          borderRadius: 8, background: "#fff", cursor: "pointer", fontSize: 13,
          color: "#374151", fontFamily: "'Trebuchet MS',sans-serif",
        }}>⬇ Download Report</button>
      </div>
    </div>
  );

  // ── Root App ───────────────────────────────────────────────────────────────
  export default function App() {
    const [page, setPage] = useState("dashboard");
    const [collapsed, setCollapsed] = useState(false);
    const [search, setSearch] = useState("");
    const sideW = collapsed ? 64 : 220;

    const renderPage = () => {
      switch (page) {
        case "dashboard": return <DashboardPage />;
        case "books":     return <BooksPage search={search} />;
        case "members":   return <MembersPage search={search} />;
        case "borrow":    return <BorrowPage />;
        case "reports":   return <ReportsPage />;
        default:          return <DashboardPage />;
      }
    };

    return (
      <div style={{ display: "flex", minHeight: "100vh", background: "#f1f5f9", fontFamily: "'Trebuchet MS',sans-serif" }}>
        <Sidebar active={page} onNav={p => { setPage(p); setSearch(""); }} collapsed={collapsed} />
        <div style={{ marginLeft: sideW, flex: 1, transition: "margin-left .3s", minWidth: 0 }}>
          <Header
            page={page}
            onToggle={() => setCollapsed(c => !c)}
            search={search}
            setSearch={setSearch}
          />
          <main style={{ padding: "28px 28px" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto" }}>
              {renderPage()}
            </div>
          </main>
        </div>
      </div>
    );
  }
