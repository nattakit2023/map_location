import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Spin } from "antd";
import { axiosInstance } from "../../service/axiosInstance/axiosInstance";

const RequireAuth = ({ children }) => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const getItem = localStorage.getItem("data")?.split(",");
    const checkauth = async () => {
      return;
    };
    if (getItem.token == undefined) {
      navigate("/authentication/login");
    } else {
      const res = checkauth();
    }
  }, [location.pathname]);

  return isLoading ? <Spin /> : children;
};

export default RequireAuth;
