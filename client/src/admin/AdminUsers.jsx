import React, { useState, useEffect } from "react";
import { Button, Modal, Form, Input, Table } from "antd";
import { EditOutlined, DeleteFilled } from "@ant-design/icons";
import { axiosInstanse } from "../api/axios";
import { useCookies } from "react-cookie";
import { toast } from "react-toastify";

const AdminUsers = () => {
  const [cookies] = useCookies(["token"]);
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [form] = Form.useForm();

  // Modal start
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
  };

  // Modal end

  // CRUD start

  // Create
  const createProduct = async (values) => {
    try {
      await axiosInstanse.post("/product", values, {
        headers: {
          Authorization: `Bearer ${cookies.token}`,
        },
      });

      toast.success("Product yaratildi!");
      handleCancel();
      getAllUsers();
    } catch (err) {
      toast.error("Xatolik yuz berdi");
      console.log(err);
    }
  };

  // Get
  const getAllUsers = async () => {
    try {
      const res = await axiosInstanse.get("/users");
      setData(res.data.allUsers);
    } catch (err) {
      toast.error("Xatolik yuz berdi");
      console.log(err);
    }
  };

  // Delete
  const deleteProduct = async (val) => {
    try {
      await axiosInstanse.delete(`/product/${val._id}`, {
        headers: {
          Authorization: `Bearer ${cookies.token}`,
        },
      });

      toast.success("Product o'chirildi!");
      getAllUsers();
    } catch (err) {
      toast.error("Xatolik yuz berdi");
      console.log(err);
    }
  };

  const setValueInputFn = (value) => {
    showModal();
    console.log(value);
    setEditId(value._id);
    form.setFieldsValue(value);
    setIsEdit(true);
  };

  // Edit fn
  const editProduct = async (values) => {
    try {
      await axiosInstanse.put(`/product/${editId}`, values, {
        headers: {
          Authorization: `Bearer ${cookies.token}`,
        },
      });

      toast.success("Product almashtirildi!");
      handleCancel();
      getAllUsers();
      setEditId(null);
      setIsEdit(false);
    } catch (err) {
      toast.error("Xatolik yuz berdi");
      console.log(err);
    }
  };

  // CRUD end

  useEffect(() => {
    getAllUsers();
  }, []);

  // Form
  const onFinish = (values) => {
    if (isEdit) {
      editProduct(values);
    } else {
      createProduct(values);
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  // Table columns
  const columns = [
    {
      title: "No",
      key: "index",
      render: (_, __, index) => index + 1,
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Age",
      dataIndex: "age",
      key: "age",
    },
    {
      title: "Password",
      dataIndex: "password",
      key: "password",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
    },
    {
      title: "Edit",
      key: "edit",
      render: (value, record) => {
        return <EditOutlined onClick={() => setValueInputFn(record)} />;
      },
    },
    {
      title: "Delete",
      key: "delete",
      render: (value, record) => {
        return (
          <DeleteFilled
            style={{ color: "red", cursor: "pointer" }}
            onClick={() => {
              deleteProduct(record);
            }}
          />
        );
      },
    },
  ];

  return (
    <>
      <Button type="primary" onClick={showModal}>
        Open Modal
      </Button>

      <Modal
        title="Category"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={false}
      >
        <Form
          form={form}
          name="basic"
          labelCol={{ span: 24 }}
          wrapperCol={{ span: 24 }}
          style={{ maxWidth: 600 }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item
            label="Image url"
            name="img_url"
            rules={[
              {
                required: true,
                message: "Please input your image!",
              },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Title"
            name="title"
            rules={[
              {
                required: true,
                message: "Please input your category title!",
              },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Price"
            name="price"
            rules={[
              {
                required: true,
                message: "Please input your price!",
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Description"
            name="desc"
            rules={[
              {
                required: true,
                message: "Please input your description!",
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              {isEdit ? "Almashtirish" : "Yartish"}
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      <Table
        dataSource={data}
        columns={columns}
        rowKey="_id"
        pagination={{
          pageSize: 8,
        }}
      />
    </>
  );
};

export default AdminUsers;
