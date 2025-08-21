import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, AreaChart, Area } from 'recharts';
import './analytics.css';

const Analytics = () => {
  // Simple, clean data
  const weeklyData = [
    { week: 'Jan', visitors: 1240 },
    { week: 'Feb', visitors: 1450 },
    { week: 'Mar', visitors: 1380 },
    { week: 'Apr', visitors: 1670 },
    { week: 'May', visitors: 1890 },
    { week: 'Jun', visitors: 2230 },
  ];

  const visitorGrowthData = [
    { month: 'Jan', growth: 1.2 },
    { month: 'Feb', growth: 2.1 },
    { month: 'Mar', growth: 1.8 },
    { month: 'Apr', growth: 2.8 },
    { month: 'May', growth: 3.2 },
    { month: 'Jun', growth: 2.9 },
  ];

  const purposeData = [
    { name: 'Business', value: 35, color: '#4285f4' },
    { name: 'Wedding', value: 25, color: '#34a853' },
    { name: 'Conference', value: 20, color: '#fbbc04' },
    { name: 'Vacation', value: 15, color: '#ea4335' },
    { name: 'Medical', value: 5, color: '#9aa0a6' },
  ];

  const amenityData = [
    { name: 'Restaurant', visits: 89 },
    { name: 'Pool', visits: 76 },
    { name: 'Conference', visits: 64 },
    { name: 'Spa', visits: 45 },
  ];

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <h1>Analytics Dashboard</h1>
        <p>Track visitor activity and hotel performance in real time</p>
      </div>

      {/* Simple Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-content">
            <h3>Total Visitors</h3>
            <p className="stat-number">2,847</p>
            <div className="stat-trend">
              <span className="trend-up">↗ 12%</span>
              <span className="trend-text">vs last month</span>
            </div>
          </div>
          <div className="mini-chart">
            <svg width="60" height="30" viewBox="0 0 60 30">
              <path d="M5,20 L15,15 L25,18 L35,10 L45,12 L55,8" stroke="#34a853" strokeWidth="2" fill="none"/>
            </svg>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-content">
            <h3>Average Stay</h3>
            <p className="stat-number">4.2 hrs</p>
            <div className="stat-trend">
              <span className="trend-up">↗ 8%</span>
              <span className="trend-text">vs last month</span>
            </div>
          </div>
          <div className="mini-chart">
            <svg width="60" height="30" viewBox="0 0 60 30">
              <path d="M5,25 L15,20 L25,22 L35,15 L45,18 L55,12" stroke="#4285f4" strokeWidth="2" fill="none"/>
            </svg>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-content">
            <h3>Active Today</h3>
            <p className="stat-number">520</p>
            <div className="stat-trend">
              <span className="trend-down">↘ 2%</span>
              <span className="trend-text">vs last month</span>
            </div>
          </div>
          <div className="mini-chart">
            <svg width="60" height="30" viewBox="0 0 60 30">
              <path d="M5,15 L15,18 L25,16 L35,20 L45,17 L55,22" stroke="#ea4335" strokeWidth="2" fill="none"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        {/* Visitor Growth */}
        <div className="chart-container">
          <h2>Visitor Growth</h2>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4285f4" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#4285f4" stopOpacity={0.05}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#666' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#666' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e0e0e0',
                  borderRadius: '6px',
                  fontSize: '12px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="visitors" 
                stroke="#4285f4" 
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorVisitors)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Growth Trend */}
        <div className="chart-container">
          <h2>Growth Trend</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={visitorGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#666' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#666' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e0e0e0',
                  borderRadius: '6px',
                  fontSize: '12px'
                }}
              />
              <Bar 
                dataKey="growth" 
                fill="#34a853"
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Purpose Distribution */}
        <div className="chart-container">
          <h2>Purpose of Visit</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={purposeData}
                cx="50%"
                cy="50%"
                outerRadius={60}
                fill="#8884d8"
                dataKey="value"
                stroke="none"
              >
                {purposeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => [`${value}%`, 'Percentage']}
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e0e0e0',
                  borderRadius: '6px',
                  fontSize: '12px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="simple-legend">
            {purposeData.map((entry, index) => (
              <div key={index} className="legend-item">
                <div className="legend-dot" style={{ backgroundColor: entry.color }}></div>
                <span>{entry.name}</span>
                <strong>{entry.value}%</strong>
              </div>
            ))}
          </div>
        </div>

        {/* Hotel Amenities */}
        <div className="chart-container">
          <h2>Popular Amenities</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={amenityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fill: '#666' }}
              />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#666' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e0e0e0',
                  borderRadius: '6px',
                  fontSize: '12px'
                }}
              />
              <Bar 
                dataKey="visits" 
                fill="#4285f4"
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;