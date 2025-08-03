import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,ReferenceLine } from 'recharts';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Card from 'react-bootstrap/Card';

const chartData = [
  { name: 'Jan', users: 400 },
  { name: 'Feb', users: 800 },
  { name: 'Mar', users: 600 },
  { name: 'Apr', users: 1400 },
];

const Dashboard = () => {
  const [rawData, setRawData] = useState([]);
  const [logData, setLogData] = useState([]);
  const [startDate, setStartDate] = useState(new Date('2000-01-01'));
  const [endDate, setEndDate] = useState(new Date());
  const [filteredData, setFilteredData] = useState([]);
  const [events, setEvents] = useState([]);
  // const [forecastData, setForecastData] = useState([]);
  const [latestVolatility, setLatestVolatility] = useState(null);
  // useEffect(() => {
  //   fetch('http://127.0.0.1:5000/api/stats')
  //     .then(res => res.json())
  //     .then(data => console.log('Latest Data:', data))
  //     .catch(err => console.error('Fetch error:', err));
  // }, []);
  useEffect(() => {
    axios.get('http://127.0.0.1:5000/api/raw')
      .then(res => setRawData(res.data))
      .catch(err => console.error(err));

    axios.get('http://127.0.0.1:5000/api/log_returns')
      .then(res => setLogData(res.data))
      .catch(err => console.error(err));
  }, []);

  const filtered = rawData.filter(d => {
    const date = new Date(d.Date);
    return date >= startDate && date <= endDate;
  });

useEffect(() => {
    // fetch('http://127.0.0.1:5000/api/filtered-data')
    //   .then(res => res.json())
    //   .then(setFilteredData)
    //   .catch(console.error);

    fetch('http://127.0.0.1:5000/api/events')
      .then(res => res.json())
      .then(setEvents)
      .catch(console.error);

    // fetch('http://127.0.0.1:5000/api/forecast')
    //   .then(res => res.json())
    //   .then(setForecastData)
    //   .catch(console.error);

    fetch('http://127.0.0.1:5000/api/volatility')
      .then(res => res.json())
      .then(data => setLatestVolatility(data.latestVolatility))
      .catch(console.error);
  }, []);

  return (
    <>
      <div className="container">
        <h3 className="my-3">Brent Oil Dashboard</h3>

        <div className="mb-3 d-flex gap-2">
          <label>Start Date:</label>
          <DatePicker selected={startDate} onChange={setStartDate} />
          <label>End Date:</label>
          <DatePicker selected={endDate} onChange={setEndDate} />
        </div>

        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={filtered}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="Date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="Price" stroke="#007bff" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className='container'>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="Date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line dataKey="Price" stroke="#007bff" />
            {events.map(ev => (
              <ReferenceLine
                key={ev.Date}
                x={ev.Date}
                stroke="red"
                strokeDasharray="3 3"
                label={{ value: ev.Event, angle: -90, position: 'insideTopRight', fontSize: 10 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>

      </div>
      {/* <div className='container'>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={forecastData}>
            <XAxis dataKey="Date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="Forecast" stroke="#28a745" />
          </LineChart>
        </ResponsiveContainer>

      </div> */}
      <div className='contianer'>
        <Card>
          <Card.Body>
            <Card.Title>30-Day Volatility</Card.Title>
            <Card.Text>{latestVolatility}%</Card.Text>
          </Card.Body>
        </Card>
      </div>
    </>
  );
};

export default Dashboard;
