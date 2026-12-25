import {  useNavigate } from "react-router-dom"
import ActionIcon from "../../components/authForm/form/ActionIcon";

export default function Actions({ rowData, handleDeleteProduct }) {
  const navigation = useNavigate();

  return (
    <>
      {/* ویرایش محصول */}
      <ActionIcon
        icon="fas fa-edit text-warning"
        pTitle="update_product"
        title="ویرایش محصول"
        onClick={() =>
          navigation("/products/add-product", {
            state: { productToEdit: rowData },
          })
        }
      />

      {/* ثبت ویژگی */}
      <ActionIcon
        icon="fas fa-receipt text-info"
        pTitle="create_product_attr"
        title="ثبت ویژگی"
        onClick={() =>
          navigation("/products/set-attr", {
            state: { selectedProduct: rowData },
          })
        }
      />

      {/* مدیریت گالری */}
      <ActionIcon
        icon="fas fa-images text-success"
        pTitle="create_product_image"
        title="مدیریت گالری"
        onClick={() =>
          navigation("/products/gallery", {
            state: { selectedProduct: rowData },
          })
        }
      />

      {/* حذف محصول */}
      <ActionIcon
        icon="fas fa-times text-danger"
        pTitle="delete_product"
        title="حذف محصول"
        onClick={() => handleDeleteProduct(rowData)}
      />
    </>
  );
}



