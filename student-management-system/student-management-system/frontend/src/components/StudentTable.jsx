export default function StudentTable({ students, onEdit, onDelete }) {
  if (!students.length) {
    return <p className="empty">No students found. Add one or change your search.</p>;
  }
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Phone</th><th>Course</th><th>Year</th><th></th></tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td data-label="Name"><strong>{s.name}</strong></td>
              <td data-label="Email">{s.email}</td>
              <td data-label="Phone">{s.phone}</td>
              <td data-label="Course">{s.course}</td>
              <td data-label="Year">{s.year}</td>
              <td className="row-actions">
                <button className="ghost" onClick={() => onEdit(s)}>Edit</button>
                <button className="danger" onClick={() => onDelete(s)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
