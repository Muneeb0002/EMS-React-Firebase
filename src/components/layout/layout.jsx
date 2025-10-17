import React, { useState } from 'react';
import {
  FileOutlined,
  PieChartOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Layout, Menu, theme } from 'antd';
import { Link, Outlet, useLocation } from 'react-router-dom';
import '../layout/layout.css';
import logo from '../../logo.svg';
import EmployeeIcon from '../../images/employee.png';
import DeptIcon from '../../images/it-department.png';
import Holiday from '../../images/holiday.png';
import Notification from '../../images/notification.png';
import Modes from '../../images/dark-mode.png';
import Approve from '../../images/approve.png';
import Reject from '../../images/reject.png';
import InactiveEmployee from '../../images/inactiveEmployee.png';
import PieChart from '../Piechart/LineChart.jsx';

const { Content, Footer, Sider } = Layout;

function getItem(label, key, icon, children) {
  return { key, icon, children, label };
}

const items = [
  getItem(<Link to="/dashboard">Dashboard</Link>, '1', <PieChartOutlined />),
  getItem('Department', '2', <FileOutlined />,[
    getItem(<Link to='/dashboard/departmentlist'>Department List</Link> ),
    getItem('Edit Department')

  ]),
  getItem('Employees', 'emp', <UserOutlined />, [
    getItem(<Link to="/dashboard/employeePage">Employees Page</Link>, '3'),
    getItem(<Link to="/dashboard/employeeAdd">Add Employee</Link>, '4'),
    getItem(<Link to="/dashboard/employeeProfile">Employee Profile</Link>, '5'),
  ]),
  getItem('Teams', 'sub2', <TeamOutlined />, [
    getItem('Team 1', '6'),
    getItem('Team 2', '8'),
  ]),
  getItem('Files', '9', <FileOutlined />),
];

const AppLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  // 🔹 Current route check for conditional dashboard render
  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard';

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* 🔹 Sidebar */}
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
        }}
      >
        <div
          className="logo"
          style={{
            height: 64,
            margin: 16,
            background: 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'flex-start',
          }}
        >
          <img
            src={logo}
            alt="App Logo"
            style={{
              height: 40,
              width: 40,
              marginRight: collapsed ? 0 : 10,
              transition: 'all 0.3s',
            }}
          />
          {!collapsed && (
            <span
              style={{
                color: 'red',
                fontSize: 18,
                fontWeight: 600,
                letterSpacing: 1,
              }}
            >
              EMS
            </span>
          )}
        </div>

        <Menu
          theme="dark"
          defaultSelectedKeys={['1']}
          mode="inline"
          items={items}
        />
      </Sider>

      {/* 🔹 Main Area */}
      <Layout
        style={{
          marginLeft: collapsed ? 80 : 200,
          transition: 'all 0.3s',
          minHeight: '100vh',
        }}
      >
        {/* Navbar */}
        <div
          className="navbar"
          style={{
            display: 'flex',
            gap: collapsed ? '630px' : '640px',
            justifyContent: collapsed ? 'space-around' : 'space-evenly',
            alignItems: 'center',
          }}
        >
          <h1>DASHBOARD</h1>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <button style={{ border: 'none', background: '#F5F5F5' }}>
              <img src={Modes} alt="" height={40} width={40} />
            </button>
            <a
              href="http://localhost:3000/dashboard"
              target="_blank"
              rel="noreferrer"
            >
              <img src={Notification} height={30} width={35} alt="" />
            </a>
          </div>
        </div>

        {/* 🔹 Conditional Content */}
        <Content style={{ padding: '20px' }}>
          {isDashboard ? (
            <div className="parentContent">
              {/* Dashboard Cards and Charts */}
              <div className="Layoutcard tecard">
                <div>
                  <span style={{ fontSize: '19px' }}>86</span>
                  <div
                    style={{
                      display: 'flex',
                      gap: '20px',
                      alignItems: 'center',
                    }}
                  >
                    <img src={EmployeeIcon} alt="" height={34} width={40} />
                    <p style={{ fontSize: '19px' }}>Active Employees</p>
                  </div>
                </div>
              </div>

              <div className="Layoutcard td-card">
                <div>
                  <span style={{ fontSize: '19px' }}>13</span>
                  <div
                    style={{
                      display: 'flex',
                      gap: '20px',
                      alignItems: 'center',
                    }}
                  >
                    <img src={DeptIcon} alt="" height={34} width={40} />
                    <p style={{ fontSize: '19px' }}>Total Department</p>
                  </div>
                </div>
              </div>

              <div className="holidayCard">
                <div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '20px',
                      alignItems: 'center',
                    }}
                  >
                    <img src={Holiday} alt="" height={40} width={44} />
                    <p style={{ fontSize: '20px' }}>Holiday / Events</p>
                  </div>
                </div>
              </div>

              <div className="Layoutcard LeaveCard">
                <div>
                  <span style={{ fontSize: '19px' }}>13</span>
                  <div
                    style={{
                      display: 'flex',
                      gap: '20px',
                      alignItems: 'center',
                    }}
                  >
                    <img src={Approve} alt="" height={40} width={50} />
                    <p style={{ fontSize: '19px' }}>Applied Leaves</p>
                  </div>
                </div>
              </div>

              <div className="Layoutcard PendingLeaveCard">
                <div>
                  <span style={{ fontSize: '19px' }}>13</span>
                  <div
                    style={{
                      display: 'flex',
                      gap: '20px',
                      alignItems: 'center',
                    }}
                  >
                    <img src={Reject} alt="" height={34} width={40} />
                    <p style={{ fontSize: '19px' }}>Pending Leaves</p>
                  </div>
                </div>
              </div>

              <div className="linechart">
                <PieChart />
              </div>

              <div className="InactiveEmployee">
                <div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '20px',
                      alignItems: 'center',
                    }}
                  >
                    <img src={InactiveEmployee} alt="" height={34} width={40} />
                    <p style={{ fontSize: '19px' }}>Inactive Employee</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <Outlet />
          )}
        </Content>

        <Footer style={{ textAlign: 'center' }}>
          Employee Management System ©{new Date().getFullYear()} Created by
          Muneeb
        </Footer>
      </Layout>
    </Layout>
  );
};

export default AppLayout;
