const ModelTable = ({ models, onEdit, onDelete }) => {
  return (
    <table border="1" width="100%" cellPadding="10">
      <thead>
        <tr style={{ backgroundColor: "#ff0000" }}>
          <th>Full Name</th>
          <th>Today's Date</th>
          <th>Date of Birth</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {models.map((model, index) => (
          <tr key={index} style={{ backgroundColor: "#add8e6" }}>
            <td>{model.fullName}</td>
            <td>{model.today}</td>
            <td>{model.dob}</td>
            <td>
              <button onClick={() => alert(JSON.stringify(model, null, 2))}>
                View Details
              </button>

              <button
                onClick={() => onEdit(index)}
                style={{ marginLeft: "5px" }}
              >
                Edit
              </button>

              <button
                onClick={() => onDelete(index)}
                style={{ marginLeft: "5px" }}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ModelTable;
