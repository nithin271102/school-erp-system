import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import axios from 'axios';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {

  const [data, setData] = useState({});

  useEffect(() => {

    axios.get(`${process.env.REACT_APP_API_URL}/dashboard`)
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  const chartData = {
    labels: [
      'Students',
      'Parents',
      'Collected Fees',
      'Pending Fees'
    ],
    datasets: [
      {
        label: 'School Statistics',
        data: [
          data.total_students || 0,
          data.total_parents || 0,
          data.collected_fees || 0,
          data.pending_fees || 0
        ]
      }
    ]
  };

  return (
    <Layout>

      <div className="container-fluid">

        <h1 className="mb-4">
          School ERP Dashboard
        </h1>

        <div className="row">

          <div className="col-md-3 mb-3">
            <div className="card shadow">
              <div className="card-body text-center">
                <h5>Total Students</h5>
                <h2>{data.total_students || 0}</h2>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card shadow">
              <div className="card-body text-center">
                <h5>Total Parents</h5>
                <h2>{data.total_parents || 0}</h2>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card shadow">
              <div className="card-body text-center">
                <h5>Collected Fees</h5>
                <h2>₹{data.collected_fees || 0}</h2>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card shadow">
              <div className="card-body text-center">
                <h5>Pending Fees</h5>
                <h2>₹{data.pending_fees || 0}</h2>
              </div>
            </div>
          </div>

        </div>

        <div className="card shadow p-4 mt-4">

          <h4 className="mb-4">
            School Statistics Chart
          </h4>

          <Bar data={chartData} />

        </div>

      </div>

    </Layout>
  );
}

export default Dashboard;