import { createPortal } from "react-dom";

const ModalsContainer = ({
  children,
  id,
  fullScreen,
  title,
  className,
  closeFunction,
}) => {
  const handleClose = (e) => {
    // برداشتن فوکوس برای رفع خطای aria-hidden در کنسول
    e.currentTarget.blur();
    if (closeFunction) {
      closeFunction(e);
    }
  };

  return createPortal(
    <div
      className={`modal fade back_smoke animate__animated animate__fadeIn animate__fast ${
        className || ""
      }`}
      id={id}
      tabIndex="-1"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`modal-dialog animate__animated animate__fadeInDown animate__fast ${
          fullScreen ? "modal-fullscreen" : ""
        }`}
      >
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title flex-fill" id="exampleModalLabel">
              {title}
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
              onClick={handleClose}
            ></button>
          </div>

          <div className="modal-body">{children}</div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              data-bs-dismiss="modal"
              onClick={handleClose}
            >
              انصراف
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.getElementById("modals-root")
  );
};

export default ModalsContainer;
