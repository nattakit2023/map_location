import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Spin } from "antd";
// import { axiosInstance } from "../../service/axiosInstance/axiosInstance";

const RequireAuth = ({ children }) => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const getItem = localStorage.getItem("data")?.split(",");
    const checkauth = async () => {
      return;
    };
    const num = 1;
    if (num == 1) {
      setIsLoading(false);
      navigate("/authentication/explore");
    } else {
      const res = checkauth();
    }
  }, [location.pathname]);

  return isLoading ? <Spin /> : children;
};

export default RequireAuth;
