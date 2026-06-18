import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addModel, deleteModel } from "./redux/actions";
import ModelTable from "./components/ModelTable";
import ModelForm from "./components/ModelForm";
import "./App.css";

function App() {
  const dispatch = useDispatch(); 
   const models = useSelector((state) => state.models);

  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    today: new Date().toISOString().split("T")[0],
    dob: "",
  });

   const handleAddModel = () => {
    dispatch(addModel({ ...form }));
    setForm({
      fullName: "",
      today: new Date().toISOString().split("T")[0],
      dob: "",
    });
    setShowModal(false);
  };

  const handleDeleteModel = (index) => {
    dispatch(deleteModel(index));
  };

  const filtered = models.filter((item) =>
    item.fullName.toLowerCase().includes(search.toLowerCase())
  );

  const handleEditModel = (index) => {
    const modelToEdit = models[index];
    setForm(modelToEdit);
    setShowModal(true);
    dispatch(deleteModel(index));
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* Top Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={() => setShowModal(true)}>+ Add Model</button>
      </div>

      <ModelTable
        models={filtered}
        onEdit={handleEditModel}
        onDelete={handleDeleteModel}
      />

      {showModal && (
        <ModelForm
          form={form}
          setForm={setForm}
          onSave={handleAddModel}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}

export default App;
