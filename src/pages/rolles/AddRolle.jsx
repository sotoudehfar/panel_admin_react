import { useEffect, useState } from "react";
import { useLocation, useNavigate, useOutletContext } from "react-router-dom";
import { Formik, Form } from "formik";

import ModalsContainer from "../../components/authForm/form/ModalsContainer";
import FormikControl from "../../components/authForm/form/FormikControl";
import SubmitButton from "../../components/authForm/form/SubmitButton";
import {
  getAllPermissionsService, 
  getSingleRolleService} from "../../services/users";
import { 
  initialValues, 
  onSubmit, 
  validationSchema, 
  roleValidationSchema, 
  permissionsValidationSchema 
} from "./Core";

const AddRolle = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const roleIdToEdit = location.state?.roleIdToEdit;
  const editType = location.state?.editType;
  const { setData } = useOutletContext();

  const [permissions, setPermissions] = useState([]);
  const [roleToEdit, setRoleToEdit] = useState(null);
  const [reInitialValues, setReInitialValues] = useState(initialValues);

  useEffect(() => {
    const loadData = async () => {
      try {
        // بارگذاری فهرست دسترسی‌ها برای افزودن نقش یا ویرایش دسترسی‌ها
        if (editType !== "role") {
          const permissionsRes = await getAllPermissionsService();

          if (permissionsRes.status === 200) {
            setPermissions(
              permissionsRes.data.data.map((permission) => ({
                id: permission.id,
                title: permission.description,
              }))
            );
          }
        }

        // دریافت نقش هنگام ویرایش نقش یا دسترسی‌های آن
        if (roleIdToEdit) {
          const roleRes = await getSingleRolleService(roleIdToEdit);

          if (roleRes.status === 200) {
            const role = roleRes.data.data;
            setRoleToEdit(role);

            if (editType === "permissions") {
              setReInitialValues({
                ...initialValues,
                permissions_id:
                  role.permissions?.map((permission) =>
                    String(permission.id)
                  ) || [],
                editPermissions: true,
              });
            } else {
              setReInitialValues({
                ...initialValues,
                title: role.title || "",
                description: role.description || "",
              });
            }
          }
        } else {
          // افزودن نقش جدید
          setReInitialValues(initialValues);
        }
      } catch (error) {
        console.error("خطا در دریافت اطلاعات نقش یا دسترسی‌ها:", error);
      }
    };

    loadData();
  }, [editType, roleIdToEdit]);

  const title = editType === "role"   ? "ویرایش نقش" : editType === "permissions"   ? `ویرایش مجوزهای دسترسی: ${roleToEdit?.title || ""}`        : "افزودن نقش کاربر";

  return (
    <ModalsContainer
      className="show d-block"
      id="add_role_modal"
      title={title}
      fullScreen={editType !== "role"}
      closeFunction={() => navigate(-1)}
    >
    <div className="container">
      <Formik
        initialValues={reInitialValues}
        onSubmit={(values, actions) =>
          onSubmit(values, actions, setData, roleToEdit, navigate)        }
        enableReinitialize
        validationSchema={
          editType === "permissions" 
            ? permissionsValidationSchema 
            : editType === "role" 
              ? roleValidationSchema 
              : validationSchema
        }
      >
          <Form className="row justify-content-center">
            {editType !== "permissions" && (
              <div className="col-12">
                <FormikControl
                  control="input"
                  type="text"
                  name="title"
                  label="عنوان نقش"
                  placeholder="فقط از حروف فارسی و لاتین استفاده کنید"
                />

                <FormikControl
                  control="textarea"
                  name="description"
                  label="توضیحات نقش"
                  placeholder="فقط از حروف فارسی و لاتین استفاده کنید"
                />
              </div>
            )}

            {editType !== "role" && (
              <FormikControl
                className="col-12"
                control="checkbox"
                name="permissions_id"
                label="دسترسی‌ها:"
                options={permissions}
              />
            )}

            <div className="btn_box text-center col-12 mt-4">
              <SubmitButton />
            </div>
          </Form>
        </Formik>
      </div>
    </ModalsContainer>
  );
};

export default AddRolle;
