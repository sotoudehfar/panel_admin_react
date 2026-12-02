import * as Yup from "yup";

import { addNewRoleService } from "../../services/users";
import { AlertForm } from "../../layout/util/AlertForm";

export const initialValues = {
  title: "",
  description: "",
  permissions_id: [],
};

export const onSubmit = async (values, actions, setData, roleToEdit, navigate) => {
  try {
    const res = await addNewRoleService(values);

    if (res.status === 201 || res.status === 200 || res.status === 202) {
      const message = typeof res.data?.message === "string" ? res.data.message : "نقش با موفقیت ثبت شد";

      AlertForm("انجام شد", message, "success");
      setData((old) => [...old, res.data.data]);
      if (navigate) navigate(-1);
    }
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message || "مشکلی در ثبت اطلاعات به وجود آمد";
    AlertForm("انجام نشد", String(errorMessage), "warning");
  }
};

// ۱. اسکیما مخصوص ویرایش اطلاعات نقش (عنوان و توضیحات)
export const roleValidationSchema = Yup.object().shape({
  title: Yup.string()
    .required("لطفا این قسمت را پر کنید")
    .matches(/^[\u0600-\u06FF\sa-zA-Z0-9!%-.$?&]+$/, "فقط از حروف و اعداد استفاده شود"),
  description: Yup.string()
    .required("لطفا این قسمت را پر کنید")
    .matches(/^[\u0600-\u06FF\sa-zA-Z0-9!%-.$?&]+$/, "فقط از حروف و اعداد استفاده شود"),
});

// ۲. اسکیما مخصوص ویرایش دسترسی‌ها
export const permissionsValidationSchema = Yup.object().shape({
  permissions_id: Yup.array().min(1, "حداقل یک مورد انتخاب کنید"),
});

// ۳. اسکیمای کامل برای ایجاد نقش جدید (ترکیب هر دو)
export const validationSchema = Yup.object().shape({
  title: Yup.string()
    .required("لطفا این قسمت را پر کنید")
    .matches(/^[\u0600-\u06FF\sa-zA-Z0-9!%-.$?&]+$/, "فقط از حروف و اعداد استفاده شود"),
  description: Yup.string()
    .required("لطفا این قسمت را پر کنید")
    .matches(/^[\u0600-\u06FF\sa-zA-Z0-9!%-.$?&]+$/, "فقط از حروف و اعداد استفاده شود"),
  permissions_id: Yup.array().min(1, "حداقل یک مورد انتخاب کنید"),
});
