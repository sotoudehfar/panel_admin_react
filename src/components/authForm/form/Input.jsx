import { ErrorMessage, FastField } from "formik";
import FormikError from "./FormikError";

export default function Input({
  type = "text",
  name,
  label,
  className,
  placeholder,
}) {
  return (
    <div className={`col-12 ${className || ""}`}>
      <div className="input-group mb-3">
        {label && (
          <span className="input-group-text w-6rem justify-content-center">
            {label}
          </span>
        )}

        <FastField
          id={name}
          type={type}
          name={name}
          className="form-control"
          placeholder={placeholder || ""}
        />
      </div>

      <ErrorMessage name={name} component={FormikError} />
    </div>
  );
}
