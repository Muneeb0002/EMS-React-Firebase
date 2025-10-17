import React from 'react';
import '../forms/signup.css';
import Logo from '../../images/employeeLogo.png'
import googleicon from '../../images/googleicon.png'

import { Button, Checkbox, Form, Input } from 'antd';
const onFinish = values => {
    console.log('Success:', values);
};
const onFinishFailed = errorInfo => {
    console.log('Failed:', errorInfo);
};
const Login = () => (
    <div className='parent'>

        <div className='HeadingSection'>
            <h1>Employeee <br /> Login </h1>
            <img src={Logo} alt="" height={140} width={140} />
      <p style={{fontFamily:"monospace"}}>Simplify.Manage.Grow</p>

        </div>

        <Form className='FormSection'

            name="basic"
            initialValues={{ remember: true }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
        >
            <h1>Login</h1>
            <Form.Item
               style={{paddingLeft:"20px"}}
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
                <Button type="primary" htmlType="submit" style={{padding:"0px 40px 0px 40px",
                    
                 }}>
                    Login
                </Button>
            </Form.Item>
            <div style={{}}>
                 <h5>OR</h5>
                <button style={{ margin:"0px 0px 0px 60px",display: "flex", alignItems: "center", gap: "8px", padding: "8px 16px",
                     border: "1px solid #ccc", borderRadius: "8px", background: "white", cursor:" pointer"}}>
                    <img src={googleicon} width="20" height="20" alt="Google Logo" />
                    Sign in with Google
                </button>

            </div>
            {/* <p>For more information,please see our <b>Privacy Policy</b> </p> */}
        </Form>
    </div>
);
export default Login;