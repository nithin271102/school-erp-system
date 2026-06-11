import { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

function Parents() {

  const [parents, setParents] = useState([]);
  const [search, setSearch] = useState('');

  const [parentName, setParentName] = useState('');
  const [mobile, setMobile] = useState('');

  useEffect(() => {
    fetchParents();
  }, []);

  const fetchParents = () => {

    axios.get(`${process.env.REACT_APP_API_URL}/parents`)
      .then((res) => {
        setParents(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  };

  const exportToExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(parents);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      'Parents'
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

    saveAs(data, 'Parents.xlsx');

  };

  const addParent = () => {

    axios.post(`${process.env.REACT_APP_API_URL}/parent`, {
      parent_name: parentName,
      mobile: mobile
    })
    .then(() => {

      alert('Parent Added Successfully');

      setParentName('');
      setMobile('');

      fetchParents();

    })
    .catch((err) => {
      console.log(err);
    });

  };

  return (
    <Layout>

      <div className="container-fluid">

        <h1 className="mb-4">Parents Management</h1>

        <div className="card shadow p-4 mb-4">

          <h4>Add Parent</h4>

          <input
            className="form-control"
            type="text"
            placeholder="Parent Name"
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
          />

          <br />

          <input
            className="form-control"
            type="text"
            placeholder="Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />

          <br />

          <button
            className="btn btn-primary"
            onClick={addParent}
          >
            Add Parent
          </button>

        </div>

        <div className="card shadow p-3">

          <div className="d-flex justify-content-between align-items-center mb-3">

            <h4>Parents List</h4>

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
            placeholder="Search Parent Name or Mobile..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <table className="table table-bordered table-striped table-hover">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Parent Name</th>
                <th>Mobile</th>
              </tr>
            </thead>

            <tbody>

              {parents
                .filter((parent) =>
                  parent.parent_name
                    .toLowerCase()
                    .includes(search.toLowerCase()) ||
                  parent.mobile
                    .toString()
                    .includes(search)
                )
                .map((parent) => (

                  <tr key={parent.id}>
                    <td>{parent.id}</td>
                    <td>{parent.parent_name}</td>
                    <td>{parent.mobile}</td>
                  </tr>

                ))}

            </tbody>

          </table>

        </div>

      </div>

    </Layout>
  );
}

export default Parents;