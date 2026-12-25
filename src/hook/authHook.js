import { useEffect, useState } from "react";
import { getUserServices } from "../services/auth";
import { useDispatch } from "react-redux";
import { receiveUserResponse } from "../redux/users/userAction";

export const useIsLogin = () => {
  const [islogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(true);

  const dispatch = useDispatch()

  const handleCheckLogin = async () => {
    try {
      const res = await getUserServices();
      setIsLogin(res.status === 200 ? true : false);

      const user = res.data
      user.full_name = [user?.first_name, user?.last_name].filter((name) => name && name !== "null").join(" ");
       dispatch(receiveUserResponse(user));

    } catch (error) {
      localStorage.removeItem("loginToken");
      setIsLogin(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loginToken = localStorage.getItem("loginToken");

    if (loginToken) {
      handleCheckLogin();
    } else {
      setIsLogin(false);
      setLoading(false);
    }
  }, []);

  return [loading, islogin];
};