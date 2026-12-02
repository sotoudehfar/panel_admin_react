import * as Yup from "yup";

import { AlertForm } from "../../layout/util/AlertForm";
import { convertFormDateToMiladi } from "../../layout/util/convertDate";
import { addNewUserService, editUserService } from "../../services/users";


export const initialValues = {
  user_name: "",
  first_name: "",
  last_name: "",
  password:'',
  phone: "",
  email: "",
  birth_date: "",
  gender: 1,
  roles_id: [],
};


export const onSubmit = async (values, actions, setData, userId,navigate) => {
  try {
    // ۱. آماده‌سازی دیتا و تبدیل تاریخ
    const payload = {
      ...values,
      birth_date: values.birth_date ? convertFormDateToMiladi(values.birth_date) : null,
    };

    // ۲. بررسی مطمئن برای حالت ویرایش (جلوگیری از خطای رشته‌های خالی یا نامعتبر)
    const isEditMode = Boolean(userId) && userId !== "null" && userId !== "undefined";

    if (isEditMode) {
      // ================= حالت ویرایش =================
      const res = await editUserService(userId, payload);

      if (res.status === 200) {
        AlertForm("با موفقیت انجام شد", res.data?.message || "ویرایش با موفقیت انجام شد", "success");

        // استخراج آبجکت کاربر آپدیت‌شده (سازگار با ساختارهای مختلف پاسخ سرور)
        const updatedUser = res.data?.data || res.data;

        setData((lastData) => {
          const newData = [...lastData];
          const index = newData.findIndex((d) => d?.id == userId);

          if (index !== -1 && updatedUser) {
            newData[index] = updatedUser;
          }
          return newData;
        });
      }
    } else {
      // ================= حالت افزودن جدید =================
      const res = await addNewUserService(payload);

      // پوشش تمام وضعیت‌های موفقیت (200، 201، 202)
      if (res.status === 200 || res.status === 201 || res.status === 202) {
        AlertForm("با موفقیت انجام شد", res.data?.message || "کاربر جدید با موفقیت ثبت شد", "success");
        actions.resetForm();
        navigate(-1); // یا navigate("/users")


        // استخراج دیتای کاربر جدید با پشتیبانی از هر دو حالت (res.data.data یا خود res.data)
        const newUser = res.data?.data || res.data;

        // فقط در صورتی رکورد به جدول اضافه شود که واقعاً یک شیء با شناسه معتبر باشد
        if (newUser && typeof newUser === "object" && newUser.id) {
          setData((old) => [...old, newUser]);
        } else {
          console.warn("پاسخ سرور فاقد شیء کاربر ثبت‌شده است:", res.data);
        }
      }
    }
  } catch (error) {
    console.error("Submit Error:", error);
    const errorMessage =
      error.response?.data?.message ||
      "خطایی در ارسال اطلاعات به سرور رخ داده است";
    AlertForm("خطا", errorMessage, "error");
  } finally {
    // خارج کردن فرم از حالت سابمیت برای جلوگیری از قفل ماندن دکمه
    actions.setSubmitting(false);
  }
};




export const validationSchema = Yup.object().shape({
  user_name: Yup.string().required("لطفاً این قسمت را پر کنید").matches(/^[\u0600-\u06FFa-zA-Z0-9%@!^_.$?]+$/,"فقط از حروف و اعداد یا کاراکترهای مجاز استفاده کنید"),

 first_name: Yup.string().required("لطفاً نام را وارد کنید").matches( /^[\u0600-\u06FFa-zA-Z\s\u200C]+$/, "فقط از حروف فارسی یا انگلیسی استفاده کنید"),
 last_name: Yup.string().required("لطفاً نام خانوادگی را وارد کنید").matches( /^[\u0600-\u06FFa-zA-Z\s\u200C]+$/,"فقط از حروف فارسی یا انگلیسی استفاده کنید"),

 phone: Yup.number() .typeError("فقط عدد وارد کنید") .required("لطفا این قسمت را پر کنید"),
 email: Yup.string().email("لطفاً فرمت ایمیل را رعایت کنید"),
   birth_date: Yup.string().matches( /^[0-9/۰-۹\s-]+$/, "فقط از اعداد و خط تیره استفاده کنید" ),
  gender: Yup.number(),
  roles_id: Yup.array().min(1, "حداقل یک مورد را انتخاب کنید"),

  // اصلاح شده: then و otherwise به صورت تابع (schema => ...)
  password: Yup.string().when("isEditing", {
    is: true,
    // در حالت ویرایش: پسورد اجباری نیست (اما اگر وارد شد، فرمت بررسی شود)
    then: (schema) =>
      schema.notRequired().nullable().matches(
        /^[\u0600-\u06FF\sa-zA-Z0-9@!%\-_.?$}]+$/,
        { message: "فقط از حروف و اعداد استفاده شود", excludeEmptyString: true }
      ),
    // در حالت ثبت‌نام/ایجاد جدید: پسورد الزامی است
    otherwise: (schema) =>
      schema
        .required("لطفا این قسمت را پر کنید")
        .matches(
          /^[\u0600-\u06FF\sa-zA-Z0-9@!%\-_.?$}]+$/,
          "فقط از حروف و اعداد استفاده شود"
        ),
  }),
});

