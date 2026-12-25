import { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CategoryContext } from "../../../context/categoryContext";
import ActionIcon from "../../../components/authForm/form/ActionIcon";

export default function Action({ rowData, handleDeleteCategory }) {
  const navigate = useNavigate();
  const params = useParams();
  const { setEditId, SetEditId } = useContext(CategoryContext);
  const handleSetEditId = setEditId || SetEditId;

  return (
    <>
      {/* ۱. آیکون مشاهده زیرمجموعه‌ها */}
      {!params.categoryId ? (
        <ActionIcon
          icon="fas fa-project-diagram text-info"
          pTitle="read_categories"
          title="زیرمجموعه"
          onClick={() =>
            navigate(`/categories/${rowData.id}`, {
              state: {
                parentData: rowData,
              },
            })
          }
        />
      ) : null}

      {/* ۲. آیکون ویرایش دسته */}
      <ActionIcon
        icon="fas fa-edit text-warning"
        pTitle="update_category"
        title="ویرایش دسته"
        data-bs-toggle="modal"
        data-bs-target="#add_product_category_modal"
        onClick={() => handleSetEditId(rowData.id)}
      />

      {/* ۳. آیکون افزودن ویژگی (فقط وقتی داخل یک زیرمجموعه هستیم) */}
      {params.categoryId ? (
        <ActionIcon
          icon="fas fa-receipt text-primary"
          pTitle="create_category_attr"
          title="افزودن ویژگی"
          onClick={() =>
            navigate(`/categories/${rowData.id}/attributes`, {
              state: {
                categoryData: rowData,
              },
            })
          }
        />
      ) : null}

      {/* ۴. آیکون حذف دسته */}
      <ActionIcon
        icon="fas fa-times text-danger"
        pTitle="delete_category"
        title="حذف دسته"
        onClick={() => handleDeleteCategory(rowData)}
      />
    </>
  );
}
