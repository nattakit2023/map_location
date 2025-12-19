import Link from "next/link";
import Image from "next/image";
import { Button } from "antd";

export default function NavLogin() {
  return (
    <div className="flex">
      <div className="bg-auto bg-cover bg-center opacity-95 ">
        <Image
          src="/img/bg-first-2_imresizer.png"
          alt="Background Image"
          layout="fill"
          objectFit="cover"
        />
      </div>
      <div className="flex justify-center items-center w-full h-screen z-10">
        <div className="grid">
          <div className="flex justify-center w-full h-28">
            <img src={"https://www.scgroupthai.com/images/client/scm.png"} />
          </div>
          <div className="text-center text-5xl font-bold mt-8">
            SC Management CO.,Ltd
          </div>
          <div className="flex justify-center mt-8">
            <Button color="primary" variant="solid" size="large">
              <Link href={"/login"} className="text-xl">
                Visit
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
