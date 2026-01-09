import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../authentication.css";
import { Image, Row, Col, Flex, Input, Typography, Button } from "antd";

const { Title, Text } = Typography;

const Login: React.FC = () => {
  const navigate = useNavigate();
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
          <Col span={15}>
            <Image
              src="../../../public/assets/logo/SC_Group.png"
              alt="Logo"
              className="login_left"
              width="15%"
              preview={false}
            />
          </Col>
          <Col span={9}>
            <Flex
              className="login_right"
              justify="center"
              align="center"
              vertical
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
                <Row>
                  <Col span={6}>
                    <Text>Username</Text>
                  </Col>
                  <Col span={18}>
                    <Input style={{ backgroundColor: "transparent" }}></Input>
                  </Col>
                </Row>
              </div>
              <div className="text">
                <Input style={{ backgroundColor: "transparent" }}></Input>
              </div>

              <div className="text">
                <Flex justify="end">
                  <Button type="primary">Login</Button>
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
            </Flex>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Login;
