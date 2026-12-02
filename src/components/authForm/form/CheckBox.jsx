import { ErrorMessage, Field } from "formik";
import FormikError from "./FormikError";

const Checkbox = ({ name, label, options = [], className = "" }) => {
  return (
    <div className={`mb-3 ${className}`}>
      {label && <label className="form-label d-block mb-2">{label}</label>}

      <ErrorMessage name={name} component={FormikError} />

      <Field name={name}>
        {({ field }) => (
          <div className="row g-3">
            {options.map((option) => (
              <div 
                className="col-12 col-sm-6 col-md-4 col-xl-3" 
                key={option.id}
              >
                {/* روش استاندارد بوت‌استرپ (سازگار با LTR و RTL) */}
                <div className="form-check d-flex align-items-center gap-2 p-0">
                  <input
                    className="form-check-input pointer m-0 flex-shrink-0"
                    type="checkbox"
                    id={`${name}_${option.id}`}
                    name={name}
                    value={option.id}
                    checked={field.value?.includes(String(option.id)) ?? false}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                  />
                  <label
                    htmlFor={`${name}_${option.id}`}
                    className="form-check-label pointer user-select-none"
                  >
                    {option.title}
                  </label>
                </div>
              </div>
            ))}
          </div>
        )}
      </Field>
    </div>
  );
};

export default Checkbox;
