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
import Cards from "./cards/Cards";
import Orders from "./orders/Orders";
import Users from "./users/Users";
import Rolles from "./roles/Roles.jsx";
import Questions from "./questions/Questions";
import Discounts from "./discounts/Discounts";
import Logout from "./auth/Logout";
import CategoryChildren from "./category/CategoryChildren.jsx";
import Attributs from "./category/attr/Attributs";
import Garanties from "./garanties/Guaranties.jsx";
import AddProduct from "./product/AddProduct.jsx";
import ProductGallery from "./product/ProductGallery.jsx";
import AddDiscounts from "./discounts/AddDiscounts.jsx";
import Permissions from "./peromissions/Permissions.jsx";
import Roles from "./roles/Roles.jsx";
import AddRole from "./roles/AddRole.jsx";
import AddUsers from "./users/AddUser.jsx";


export default function Content() {
  const { showSidebar } = useContext(AdminContext);

  return (
    <section
      id="content_section"
      className={`bg-light py-2 px-3 ${showSidebar ? "with_sidebar" : null}`}
    >
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/category" element={<Category />}>
          <Route path=":categoryId" element={<CategoryChildren />} />
        </Route>
        <Route path="/product" element={<Product />} />
        <Route path="/product/add-product" element={<AddProduct />} />
        <Route path="/product/gallery" element={<ProductGallery />} />
        <Route
          path="/category/:categoryId/attributes"
          element={<Attributs />}
        />
        <Route path="/colors" element={<Colors />} />
        <Route path="/garanties" element={<Garanties />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/comments" element={<Comments />} />
        <Route path="/deliveries" element={<Deliveries />} />
        <Route path="/cards" element={<Cards />} />
        <Route path="/orders" element={<Orders />} />
      
        <Route path="/rolls" element={<Rolles />} />
        <Route path="/questions" element={<Questions />} />
        <Route path="/permissions" element={<Permissions />} />
        <Route path="/discounts" element={<Discounts />}>
          <Route path="add-discount-code" element={<AddDiscounts />} />
        </Route>
        <Route path="/roles" element={<Roles />}>
          <Route path="add-role" element={<AddRole />} />
        </Route>
        <Route path="/users" element={<Users />}>
          <Route path="add-users" element={<AddUsers />} />
        </Route>
        <Route path="/logout" element={<Logout />} />
        <Route path="*" element={<Dashboard />} /> /*if user enter other word
        redirect to dashbord*/
      </Routes>
    </section>
  );
}
