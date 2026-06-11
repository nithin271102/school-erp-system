import { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

function Fees() {

  const [fees, setFees] = useState([]);

  const [studentId, setStudentId] = useState('');
  const [totalFee, setTotalFee] = useState('');
  const [paidFee, setPaidFee] = useState('');
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    fetchFees();
  }, []);

  const fetchFees = () => {

    axios.get(`${process.env.REACT_APP_API_URL}/pending-fees`)
      .then((res) => {
        setFees(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  };

  const exportToExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(fees);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      'Fees'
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

    saveAs(data, 'Fees.xlsx');

  };

  const addFee = () => {

    axios.post(`${process.env.REACT_APP_API_URL}/fee`, {
      student_id: studentId,
      total_fee: totalFee,
      paid_fee: paidFee,
      due_date: dueDate
    })
    .then(() => {

      alert('Fee Added Successfully');

      setStudentId('');
      setTotalFee('');
      setPaidFee('');
      setDueDate('');

      fetchFees();

    })
    .catch((err) => {
      console.log(err);
    });

  };

  return (
    <Layout>

      <div className="container-fluid">

        <h1 className="mb-4">Fees Management</h1>

        <div className="card shadow p-4 mb-4">

          <h4>Add Fee</h4>

          <input
            className="form-control"
            type="text"
            placeholder="Student ID"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />

          <br />

          <input
            className="form-control"
            type="number"
            placeholder="Total Fee"
            value={totalFee}
            onChange={(e) => setTotalFee(e.target.value)}
          />

          <br />

          <input
            className="form-control"
            type="number"
            placeholder="Paid Fee"
            value={paidFee}
            onChange={(e) => setPaidFee(e.target.value)}
          />

          <br />

          <input
            className="form-control"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <br />

          <button
            className="btn btn-primary"
            onClick={addFee}
          >
            Add Fee
          </button>

        </div>

        <div className="card shadow p-3">

          <div className="d-flex justify-content-between align-items-center mb-3">

            <h4>Pending Fees</h4>

            <button
              className="btn btn-success"
              onClick={exportToExcel}
            >
              Export Excel
            </button>

          </div>

          <table className="table table-bordered table-striped table-hover">

            <thead className="table-dark">
              <tr>
                <th>Student</th>
                <th>Parent</th>
                <th>Mobile</th>
                <th>Total Fee</th>
                <th>Paid Fee</th>
                <th>Pending Fee</th>
                <th>Due Date</th>
              </tr>
            </thead>

            <tbody>

              {fees.map((fee, index) => (

                <tr key={index}>
                  <td>{fee.student_name}</td>
                  <td>{fee.parent_name}</td>
                  <td>{fee.mobile}</td>
                  <td>₹{fee.total_fee}</td>
                  <td>₹{fee.paid_fee}</td>
                  <td>₹{fee.pending_fee}</td>
                  <td>{fee.due_date}</td>
                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </Layout>
  );
}

export default Fees;