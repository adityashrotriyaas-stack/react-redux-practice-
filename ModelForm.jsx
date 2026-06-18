const ModelForm = ({ form, setForm, onSave, onClose }) => {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "20px",
          width: "350px",
          borderRadius: "8px",
        }}
      >
        <h3>Add Model</h3>

        <input
          type="text"
          placeholder="Full Name"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <input
          type="date"
          value={form.today}
          onChange={(e) => setForm({ ...form, today: e.target.value })}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <input
          type="date"
          value={form.dob}
          onChange={(e) => setForm({ ...form, dob: e.target.value })}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <button onClick={onSave}>Save</button>

        <button onClick={onClose} style={{ marginLeft: "10px" }}>
          Cancel
        </button>
      </div>
    </div>
  );
};

export default ModelForm;
