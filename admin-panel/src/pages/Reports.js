import { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

function Reports() {

  const [reports, setReports] = useState([]);

  useEffect(() => {

    axios.get(`${process.env.REACT_APP_API_URL}/report`)
      .then((res) => {
        setReports(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  const exportToExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(reports);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      'Reports'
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

    saveAs(data, 'Reports.xlsx');

  };

  const exportToPDF = () => {

    const doc = new jsPDF();

    doc.text('Fee Reports', 14, 15);

    autoTable(doc, {
      head: [[
        'Student',
        'Parent',
        'Total Fee',
        'Paid Fee',
        'Pending Fee'
      ]],
      body: reports.map(item => [
        item.student_name,
        item.parent_name,
        item.total_fee,
        item.paid_fee,
        item.pending_fee
      ])
    });

    doc.save('Reports.pdf');

  };

  return (
    <Layout>

      <div className="container-fluid">

        <h1 className="mb-4">Fee Reports</h1>

        <div className="card shadow p-3">

          <div className="d-flex justify-content-between align-items-center mb-3">

            <h4>Reports List</h4>

            <div>

              <button
                className="btn btn-success me-2"
                onClick={exportToExcel}
              >
                Export Excel
              </button>

              <button
                className="btn btn-danger"
                onClick={exportToPDF}
              >
                Export PDF
              </button>

            </div>

          </div>

          <table className="table table-bordered table-striped table-hover">

            <thead className="table-dark">
              <tr>
                <th>Student</th>
                <th>Parent</th>
                <th>Total Fee</th>
                <th>Paid Fee</th>
                <th>Pending Fee</th>
              </tr>
            </thead>

            <tbody>

              {reports.map((item, index) => (

                <tr key={index}>
                  <td>{item.student_name}</td>
                  <td>{item.parent_name}</td>
                  <td>₹{item.total_fee}</td>
                  <td>₹{item.paid_fee}</td>
                  <td>₹{item.pending_fee}</td>
                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </Layout>
  );
}

export default Reports;