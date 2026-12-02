import { useLocation, useNavigate, useOutletContext } from "react-router-dom";
import ModalsContainer from "../../components/authForm/form/ModalsContainer";
import { Form, Formik } from "formik";
import { initialValues, onSubmit, validationSchema } from "./core";
import FormikControl from "../../components/authForm/form/FormikControl";
import SubmitButton from "../../components/authForm/form/SubmitButton";
import { useEffect, useState } from "react";
import { getAllRolesService, getSingleUserService } from "../../services/users";
import { convertDate } from "../../layout/util/convertDate";

export default function AddUser() {
  const navigate = useNavigate();
  const location = useLocation()
  const userId = location.state?.userId
  const {setData} = useOutletContext()
  const [userToEdit, setUserToEdit] = useState(null)
 // این استیت برای دریافت نقش هااز سروره
  const [allRoles, setAllRoles] = useState([])
 //در حالت ویرایش بادی نقش ها کاربر نمایش داده شود که از سرور می گیرم و در ایناستیت می ریزم
  const [selectedRoles, setSelectedRoles] = useState([])
  const [reInitialValues, setReInitialValues] = useState(null)

  const handleGetAllRoles = async () => {
    

  const res = await getAllRolesService();

  if (res.status === 200) {
    setAllRoles(
      res.data.data.map((r) => ({
        id: r.id,
        value: r.title,
      }))
    );
  }
};

const handleGetUserData = async () => {
  try {
    const res = await getSingleUserService(userId);

    console.log("پاسخ کامل سرویس:", res);
    console.log("وضعیت پاسخ:", res?.status);
    console.log("داده‌ی پاسخ:", res?.data);

    if (res?.status === 200) {
      setUserToEdit(res.data.data);
    }
  } catch (error) {
    console.error("خطا در دریافت کاربر:", error);
    console.error("پاسخ خطا:", error?.response);
  }
};

useEffect(() => {
  handleGetAllRoles();
 
  if (userId) {
    handleGetUserData();
  }
}, []);

  useEffect(() => {
  
  if (userToEdit) { 
    setSelectedRoles(
      userToEdit.roles.map((r) => {
        return { id: r.id, value: r.title };
      })
    );

    const roles_id = userToEdit.roles.map((p) => p.id);

    setReInitialValues({
      birth_date: userToEdit.birth_date
        ? convertDate(userToEdit.birth_date, "jD / jM / jYYYY")
        : "",
      roles_id,
      password: "",
      user_name: userToEdit.user_name || "",
      first_name: userToEdit.first_name || "",
      last_name: userToEdit.last_name || "",
      phone: userToEdit.phone || "",
      email: userToEdit.email || "",
      gender: userToEdit.gender || 1,
      isEditing: true,
    });
  }
}, [userToEdit]);





  return (
    <>
      <ModalsContainer
        className="show d-block"
        fullscreen={true}
        id="add_user_modal"
        title={"افزودن کاربر"}
        closeFunction={() => navigate(-1)}
      >
        <div className="container">
          <Formik
            initialValues={reInitialValues || initialValues}
            onSubmit={
              (values, actions) => onSubmit(values, actions, setData, userId,navigate)
            }
            validationSchema={validationSchema}
            enableReinitialize
          >
            {(formik) => {
              return (
                <Form className="row justify-content-center">
                  <div className="row justify-content-center">
                    <FormikControl
                      className="col-md-8"
                      control="input"
                      type="text"
                      name="user_name"
                      label="نام کاربری"
                      placeholder="فقط از حروف فارسی و لاتین استفاده کنید"
                    />
                    <FormikControl
                      className="col-md-8"
                      control="input"
                      type="text"
                      name="first_name"
                      label="نام"
                      placeholder="فقط از حروف فارسی و لاتین استفاده کنید"
                    />
                    <FormikControl
                      className="col-md-8"
                      control="input"
                      type="text"
                      name="last_name"
                      label="نام خانوادگی"
                      placeholder="فقط از حروف فارسی و لاتین استفاده کنید"
                    />
                    <FormikControl
                      className="col-md-8"
                      control="input"
                      type="text"
                      name="phone"
                      label="شماره موبایل"
                      placeholder="فقط از حروف فارسی و لاتین استفاده کنید"
                    />

                    <FormikControl
                      className="col-md-8"
                      control="input"
                      type="text"
                      name="email"
                      label="ایمیل"
                      placeholder="example@gmail.com فقط فرمت ایمیل :"
                    />
                    <FormikControl
                      className="col-md-8"
                      control="input"
                      type="password"
                      name="password"
                      label="کلمه عبور"
                      placeholder="فقط از حروف فارسی و لاتین استفاده کنید"
                    />
                    <FormikControl
                      className="col-md-8"
                      control="date"
                      formik={formik}
                      name="birth_date"
                      label="تاریخ تولد"
                      initialDate={userToEdit ? userToEdit.birth_date:undefined}
                      yearsLimit={{ from: 100, to: 0 }}
                    />
                    <FormikControl
                      className="col-md-6 col-lg-8"
                      control="select"
                      options={[
                        { id: 1, value: "مرد" },
                        { id: 0, value: "زن" },
                      ]}
                      name="gender"
                      label="جنسیت"
                      firstItem="جنسیت خود را انتخاب کنید"
                    />
                    <FormikControl
                      label="نقش‌ها"
                      className="col-md-6 col-lg-8"
                      control="searchableSelect"
                      options={allRoles}
                      name="roles_id"
                      firstItem="لطفاً نقش‌های مورد نظر را انتخاب کنید"
                      resultType="array"
                      initialItems={selectedRoles}
                    />
                    <div className="btn_box text-center col-12 mt-4">
                      <SubmitButton />
                    </div>
                  </div>
                </Form>
              );
            }}
          </Formik>
        </div>
      </ModalsContainer>
    </>
  );
}
