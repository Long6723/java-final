import { useState, type FC } from "react";
import { ConfigProvider, Form, Layout, notification } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { FaPlus, FaTrash } from "react-icons/fa6";

import MyButton from "~/components/ui/button";
import MyInput from "~/components/ui/input";
import MySelect from "~/components/ui/select";
import MyTable from "~/components/ui/table";
import type { ColumnsType } from "antd/es/table";

const StaffPage: FC = () => {
  const [api, contextHolder] = notification.useNotification();

  const columns: ColumnsType<any> = [
    {
      title: "Tên Nhân Viên",
      dataIndex: "name",
      key: "name",
      render: (text: string) => <span>{text}</span>,
    },
    {
      title: "Chức Vụ",
      dataIndex: "position",
      key: "position",
      render: (text: string) => <span>{text}</span>,
    },
    {
      title: "Phòng Ban",
      dataIndex: "department",
      key: "department",
      render: (text: string) => <span>{text}</span>,
    },
    {
      title: "Hành Động",
      key: "action",
      render: (_, record) => (
        <MyButton
          className="!bg-red-600 !text-white !px-4 !py-2 !rounded-lg hover:!bg-red-700"
          // onClick={() => handleDelete(record._id)}
        >
          <FaTrash className="mr-2" /> Xóa
        </MyButton>
      ),
    },
  ];

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#1677ff",
        },
        components: {
          Pagination: {
            colorPrimary: "#1677ff",
            colorPrimaryHover: "#4096ff",
          },
        },
      }}
    >
      {contextHolder}
      <div className="flex items-center mb-6">
        <h1 className="text-2xl font-bold">Quản Lý Chấm Công</h1>
        <MyButton className="!ml-auto !px-[40px] !py-[20px] !text-[16px] !rounded-lg !border !border-green-600 !bg-green-600 !text-white hover:!bg-green-700">
          <FaPlus className="mr-2" /> Thêm Nhân Viên
        </MyButton>
      </div>

      <div className="flex flex-wrap gap-4 bg-white shadow-md rounded-xl py-4 px-6 items-center  w-full">
        <MyInput
          className="!w-[500px] !p-2 !pl-6 !text-[16px] !rounded-lg !border !border-gray-300 "
          placeholder="Tìm kiếm người dùng"
          //   value={search}
          // onChange={(e) => setSearch(e.target.value)}
          // onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <MyButton
          className="!py-[20px] !px-[14px] !rounded-lg !border !border-gray-400 
               !bg-gray-200 hover:!bg-gray-300 !text-gray-700"
          // onClick={handleSearch}
        >
          <SearchOutlined className="text-xl" />
        </MyButton>

        <MySelect
          className="!w-[200px]"
          // value={statusFilter}
          // onChange={(val) => setStatusFilter(val)}
          options={[{ label: "All", value: "all" }]}
        />

        <MySelect
          className="!w-[200px]"
          //   value={statusFilter}
          //   onChange={(val) => setStatusFilter(val)}
          options={[{ label: "All", value: "all" }]}
        />

        <MySelect
          className="!w-[200px]"
          //   value={sortBy}
          //   onChange={(val) => setSortBy(val)}
          //   options={sortByOptions}
          placeholder="Sắp xếp theo"
        />

        <MyButton
          className="!py-[20px] !px-[14px] !rounded-lg !border !border-gray-400 
               !bg-gray-100 hover:!bg-gray-200 !text-gray-700"
        >
          Xóa bộ lọc
        </MyButton>
      </div>

      <div className="mt-6 bg-white shadow-md rounded-xl p-6">
        <MyTable columns={columns} />
      </div>
    </ConfigProvider>
  );
};

export default StaffPage;
