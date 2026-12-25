import { useContext } from "react";

import { AdminContext } from "../context/adminLayoutContext";
import Product from "./product/Product";
import Category from "./category/Category";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./dashboard/Dashboard";
import Colors from "./colors/Colors";
import Brands from "./brands/Brands";
import Comments from "./comments/Comments";
import Deliveries from "./deliveries/Deliveries";
import Carts from "./carts/Carts.jsx";
import Orders from "./orders/Orders";
import Users from "./users/Users";
import Guaranties from "./guaranties/Guaranties";
import Questions from "./questions/Questions";
import Discounts from "./discounts/Discounts";
import Logout from "./auth/Logout";
import CategoryChildren from "./category/CategoryChildren.jsx";
import Attributs from "./category/attr/Attributs";
import AddProduct from "./product/AddProduct.jsx";
import ProductGallery from "./product/ProductGallery.jsx";
import AddDiscounts from "./discounts/AddDiscounts.jsx";
import Permissions from "./peromissions/Permissions.jsx";
import AddUsers from "./users/AddUser.jsx";

import PermComponent from "../components/authForm/form/PermComponent.jsx";
import { useHasPermission } from "../hook/peromissionHook.js";
import AddRolle from "./rolles/AddRolle.jsx";
import Rolles from "./rolles/Rolles.jsx";

export default function Content() {
  const { showSidebar } = useContext(AdminContext);
  const hasCategoryPermission = useHasPermission("read_categories");
  const hasDiscountPermission = useHasPermission("read_discounts");
  const hasUserPermission = useHasPermission("read_users");
  const hasRolePermission = useHasPermission("read_roles");

  return (
<section
  id="content_section"
  className={`bg-light py-2 px-3 ${
    showSidebar ? 'with_sidebar' : null
  }`}
>
  <Routes>
    <Route path="/" element={<Dashboard />} />

    {hasCategoryPermission && (
      <Route path="/categories" element={<Category />}>
        <Route
          path=":categoryId"
          element={<CategoryChildren />}
        />
      </Route>
    )}

    <Route
      path="/categories/:categoryId/attributes"
      element={
        <PermComponent
          component={<Attributs />}
          pTitle="read_category_attrs"
        />
      }
    />

    <Route
      path="/products"
      element={
        <PermComponent
          component={<Product />}
          pTitle="read_products"
        />
      }
    />

    <Route
      path="/products/add-product"
      element={
        <PermComponent
          component={<AddProduct />}
          pTitle="create_product"
        />
      }
    />

    {/* <Route
      path="/products/set-attr"
      element={
        <PermComponent
          component={<SetAttribute />}
          pTitle="create_product_attr"
        />
      }
    /> */}

    <Route
      path="/products/gallery"
      element={
        <PermComponent
          component={<ProductGallery />}
          pTitle="create_product_image"
        />
      }
    />

    <Route
      path="/colors"
      element={
        <PermComponent
          component={<Colors />}
          pTitle="read_colors"
        />
      }
    />

    <Route
      path="/guaranties"
      element={
        <PermComponent
          component={<Guaranties />}
          pTitle="read_guaranties"
        />
      }
    />

    <Route
      path="/brands"
      element={
        <PermComponent
          component={<Brands />}
          pTitle="read_brands"
        />
      }
    />

    {hasDiscountPermission && (
      <Route path="/discounts" element={<Discounts />}>
        <Route
          path="add-discount-code"
          element={
            <PermComponent
              component={<AddDiscounts />}
              pTitle="create_discount"
            />
          }
        />
      </Route>
    )}

    <Route path="/carts" element={<Carts />} />
    <Route path="/orders" element={<Orders />} />
    <Route path="/deliveries" element={<Deliveries />} />

    {hasUserPermission && (
      <Route path="/users" element={<Users />}>
        <Route
          path="add-user"
          element={
            <PermComponent
              component={<AddUsers />}
              pTitle="create_user"
            />
          }
        />
      </Route>
    )}

    {hasRolePermission && (
      <Route path="/rolles" element={<Rolles />}>
        <Route
          path="add-rolle"
          element={
            <PermComponent
              component={<AddRolle />}
              pTitle="create_role"
            />
          }
        />
      </Route>
    )}

    <Route
      path="/permissions"
      element={
        <PermComponent
          component={<Permissions />}
          pTitle="read_permissions"
        />
      }
    />

    <Route path="/questions" element={<Questions />} />
    <Route path="/comments" element={<Comments />} />
    <Route path="/logout" element={<Logout />} />
  </Routes>
</section>


  );
}
