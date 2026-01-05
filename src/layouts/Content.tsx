import { Layout } from "antd";
import { Outlet } from "react-router-dom";

const { Content } = Layout;

const Contents = (props: any) => {
  return (
    <>
      <Content>
        <Outlet context={props.data} />
      </Content>
    </>
  );
};

export default Contents;
