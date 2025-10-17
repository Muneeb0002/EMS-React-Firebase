import React from 'react';
import '../forms/signup.css';
import Logo from '../../images/employeeLogo.png'
import { Link } from 'react-router-dom';


import { Button, Checkbox, Form, Input } from 'antd';
import Login from './login';
const onFinish = values => {
  console.log('Success:', values);
};
const onFinishFailed = errorInfo => {
  console.log('Failed:', errorInfo);
};
const Signup = () => (
  <div className='parent'>

    <div className='HeadingSection'>
      <h1>Employeee </h1>
      <img src={Logo} alt="" height={140} width={140} />
      <p style={{ fontFamily: "monospace" }}>Simplify.Manage.Grow</p>
    </div>

    <Form className='FormSection'
      name="basic"
      initialValues={{ remember: true }}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      autoComplete="off"
    >
      <h1>Signup</h1>
      <Form.Item
        label="Username"
        name="username"
        rules={[{ required: true, message: 'Please input your username!' }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        style={{ paddingLeft: "20px" }}
        label="Email"
        name="email"
        rules={[{ required: true, message: 'Please input your email!' }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Password"
        name="password"
        rules={[{ required: true, message: 'Please input your password!' }]}
      >
        <Input.Password />
      </Form.Item>

      <Form.Item name="remember" valuePropName="checked" label={null}>
        <Checkbox>Remember me</Checkbox>
      </Form.Item>

      <Form.Item label={null}>
        <Button type="primary" htmlType="submit">
          Sign up
        </Button>
      </Form.Item>
      <p>
        Already have an Account?{" "}
        <Link to="/login">Login</Link>
      </p>
    </Form>
  </div>
);
export default Signup;