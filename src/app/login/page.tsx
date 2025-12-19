import React from "react";
import Image from "next/image";
import { Card, Button, Input } from "antd";
import { EyeOutlined } from "@ant-design/icons";
import image_logo from "../../../public/img/SC.png";

const LoginPage: React.FC = () => {
  return (
    <div className="flex justify-center items-center w-full h-screen  bg-blue-950">
      <Card title={<Image src={image_logo} alt="" width={100} height={100} />}>
        <div>Smart Ship Solution</div>
        <Input placeholder="Username" />
        <Input placeholder="Password" suffix={<EyeOutlined />} />
        <Button color="primary" variant="solid" size="large">
          Login
        </Button>
      </Card>
    </div>
  );
};

export default LoginPage;
