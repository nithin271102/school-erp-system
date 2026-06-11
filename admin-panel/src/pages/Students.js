import { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

function Students() {

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');

  const [parentId, setParentId] = useState('');
  const [studentName, setStudentName] = useState('');
  const [className, setClassName] = useState('');
  const [sectionName, setSectionName] = useState('');

  const [editId, setEditId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    axios.get(`${process.env.REACT_APP_API_URL}/students`)
      .then((res) => {
        setStudents(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const exportToExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(students);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      'Students'
    );

    const excelBuffer = XLSX.write(
      workbook,
      {
        bookType: 'xlsx',
        type: 'array'
      }
    );

    const data = new Blob(
      [excelBuffer],
      {
        type:
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      }
    );

    saveAs(data, 'Students.xlsx');

  };

  const clearForm = () => {
    setParentId('');
    setStudentName('');
    setClassName('');
    setSectionName('');
    setEditId(null);
    setIsEditing(false);
  };

  const addStudent = () => {

    axios.post(`${process.env.REACT_APP_API_URL}/student`, {
      parent_id: parentId,
      student_name: studentName,
      class_name: className,
      section_name: sectionName
    })
    .then(() => {

      alert('Student Added Successfully');

      clearForm();
      fetchStudents();

    })
    .catch((err) => {
      console.log(err);
    });

  };

  const editStudent = (student) => {

    setEditId(student.id);
    setStudentName(student.student_name);
    setClassName(student.class_name);
    setSectionName(student.section_name);
    setIsEditing(true);

  };

  const updateStudent = () => {

    axios.put(
      `http://localhost:5000/api/student/${editId}`,
      {
        student_name: studentName,
        class_name: className,
        section_name: sectionName
      }
    )
    .then(() => {

      alert('Student Updated Successfully');

      clearForm();
      fetchStudents();

    })
    .catch((err) => {
      console.log(err);
    });

  };

  const deleteStudent = (id) => {

    if (!window.confirm('Delete this student?')) {
      return;
    }

    axios.delete(`${process.env.REACT_APP_API_URL}/student/${id}`)
      .then(() => {

        alert('Student Deleted');
        fetchStudents();

      })
      .catch((err) => {
        console.log(err);
      });

  };

  return (
    <Layout>

      <div className="container-fluid">

        <h1 className="mb-4">Students Management</h1>

        <div className="card shadow p-4 mb-4">

          <h4>
            {isEditing ? 'Edit Student' : 'Add Student'}
          </h4>

          {!isEditing && (
            <>
              <input
                className="form-control"
                type="text"
                placeholder="Parent ID"
                value={parentId}
                onChange={(e) => setParentId(e.target.value)}
              />
              <br />
            </>
          )}

          <input
            className="form-control"
            type="text"
            placeholder="Student Name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />

          <br />

          <input
            className="form-control"
            type="text"
            placeholder="Class"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
          />

          <br />

          <input
            className="form-control"
            type="text"
            placeholder="Section"
            value={sectionName}
            onChange={(e) => setSectionName(e.target.value)}
          />

          <br />

          {isEditing ? (
            <>
              <button
                className="btn btn-success"
                onClick={updateStudent}
              >
                Update Student
              </button>

              <button
                className="btn btn-secondary ms-2"
                onClick={clearForm}
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              className="btn btn-primary"
              onClick={addStudent}
            >
              Add Student
            </button>
          )}

        </div>

        <div className="card shadow p-3">

          <div className="d-flex justify-content-between align-items-center mb-3">

            <h4>Students List</h4>

            <button
              className="btn btn-success"
              onClick={exportToExcel}
            >
              Export Excel
            </button>

          </div>

          <input
            className="form-control mb-3"
            type="text"
            placeholder="Search Student Name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <table className="table table-bordered table-striped table-hover">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Class</th>
                <th>Section</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {students
                .filter((student) =>
                  student.student_name
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((student) => (

                  <tr key={student.id}>

                    <td>{student.id}</td>
                    <td>{student.student_name}</td>
                    <td>{student.class_name}</td>
                    <td>{student.section_name}</td>

                    <td>

                      <button
                        className="btn btn-warning btn-sm"
                        onClick={() => editStudent(student)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm ms-2"
                        onClick={() => deleteStudent(student.id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

            </tbody>

          </table>

        </div>

      </div>

    </Layout>
  );
}

export default Students;