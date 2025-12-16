import React, { useState } from "react";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  HomeOutlined,
  FileImageOutlined,
  TeamOutlined,
  UserOutlined,
  FileDoneOutlined,
  ScheduleOutlined,
} from "@ant-design/icons";
import { Button, Layout, Menu, theme } from "antd";
import { Outlet, useNavigate, useLocation } from "react-router";
import "./main-layout.css";

const { Header, Sider, Content } = Layout;

const App: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const navigate = useNavigate();
  const location = useLocation();

  const getSelectedKeys = () => {
    const path = location.pathname;

    // if (path.includes("/voucher/discounts")) return ["voucher/discounts"];
    if (path.includes("/news")) return ["news"];

    if (path === "/") return ["/"];
    if (path.includes("/personnel-management")) return ["personnel-management"];
    if (path.includes("/department-management"))
      return ["department-management"];
    if (path.includes("/timekeeping-management"))
      return ["timekeeping-management"];
    if (path.includes("/contract-management")) return ["contract-management"];

    return ["/"];
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
        }}
      >
        <div />
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={getSelectedKeys()}
          onClick={(data) => {
            navigate(data.key);
          }}
          items={[
            {
              key: "/",
              icon: <HomeOutlined />,
              label: "Dashboard",
            },
            {
              key: "personnel-management",
              icon: <UserOutlined />,
              label: "Personnel-management",
            },
            {
              key: "department-management",
              icon: <TeamOutlined />,
              label: "Department-management",
            },
            {
              key: "timekeeping-management",
              icon: <ScheduleOutlined />,
              label: "Timekeeping-management",
            },
            {
              key: "contract-management",
              icon: <FileDoneOutlined />,
              label: "Contract-management",
            },
          ]}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: "16px",
              width: 64,
              height: 64,
            }}
          />
        </Header>
        <Content
          style={{
            margin: "24px 16px",
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default App;
