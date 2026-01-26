import React, { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../authentication.css";
import {
  Image,
  Row,
  Col,
  Flex,
  Input,
  Typography,
  Button,
  Divider,
} from "antd";

const { Title, Text } = Typography;

interface LoginType{
  username: string;
  password: string;
}

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [login, setLogin]  = useState<Partial<LoginType>>({
    username: "",
    password: ""
  });

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log(login);
    if (login.username === "admin" && login.password === "admin") {
      localStorage.setItem("token", "Secret001");
      navigate("/dashboard");
    }
  };

  return (
    <div>
      <div className="background_image">
        <Image
          src="../../../public/assets/image/Background_Login_1920.png"
          alt="Background"
          width="100%"
          height="100%"
          preview={false}
        />
      </div>
      <div>
        <Row className="front_background_100">
          <Col span={14}>
            <Image
              src="../../../public/assets/logo/SC_Group_White.png"
              alt="Logo"
              className="login_left"
              width="15%"
              preview={false}
            />
          </Col>
          <Col span={1}>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                height: "100%",
              }}
            >
              <Divider
                type="vertical"
                style={{
                  height: "50%",
                  borderInlineStart: "2px solid white",
                  top: "25%",
                }}
              />
            </div>
          </Col>
          <Col span={9}>
            <Flex
              className="login_right"
              justify="center"
              align="center"
              vertical
            >
              <div
                style={{
                  backgroundColor: "rgba(255,255,255,0.2)",
                  // border: "0.5px solid white",
                  borderRadius: "10px",
                  backdropFilter: "blur(10px)",
                  padding: "10px 30px",
                }}
              >
                <div className="text">
                  <Flex align="end" vertical>
                    <Text
                      style={{
                        fontFamily: "FontSC",
                        fontSize: "24px",
                        color: "#FFFFFF",
                      }}
                    >
                      Smart Ship Solution
                    </Text>
                    <Text
                      style={{
                        fontFamily: "FontSCdescript",
                        fontSize: "14px",
                        color: "#FFFFFF",
                      }}
                    >
                      2021 SCM and all rights reserved.
                    </Text>
                  </Flex>
                </div>
                <div className="text">
                  <Row justify="center" align="middle" gutter={[16, 24]}>
                    <Col span={6}>
                      <Title
                        level={5}
                        style={{
                          margin: 0,
                          color: "#FFFFFF",
                          fontSize: "18px",
                        }}
                      >
                        Username
                      </Title>
                    </Col>
                    <Col span={18}>
                      <Input
                        type="text"
                        placeholder="Enter your username"
                        required
                        onChange={(e) => setLogin({...login, username: e.target.value})}
                        style={{
                          backgroundColor: "transparent",
                          height: "40px",
                          color: "white",
                        }}
                      ></Input>
                    </Col>
                    {/*</Row>*/}
                    {/*</div>
              <div className="text">*/}
                    {/*<Row justify="center" align="middle">*/}
                    <Col span={6}>
                      <Title
                        level={5}
                        style={{
                          margin: 0,
                          color: "#FFFFFF",
                          fontSize: "18px",
                        }}
                      >
                        Password
                      </Title>
                    </Col>
                    <Col span={18}>
                      <Input
                        type="password"
                        placeholder="Enter your password"
                        required
                        onChange={(e) => setLogin({...login, password: e.target.value})}
                        style={{
                          backgroundColor: "transparent",
                          height: "40px",
                          color: "white",
                        }}
                      ></Input>
                    </Col>
                  </Row>
                </div>

                <div className="text">
                  <Flex justify="end">
                    <Button type="primary" onClick={(e) => handleFormSubmit(e)}>Login</Button>
                  </Flex>
                </div>
                <div className="text">
                  <Flex justify="end">
                    <Text
                      style={{
                        fontFamily: "FontSCdescript",
                        fontSize: "14px",
                        color: "#CCCCCC",
                      }}
                    >
                      Designed by{" "}
                      <Text
                        style={{
                          fontFamily: "FontSCdescript",
                          fontSize: "14px",
                          color: "#FFFFFF",
                        }}
                      >
                        Ship Expert V1.1
                      </Text>
                    </Text>
                  </Flex>
                </div>
              </div>
            </Flex>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Login;
