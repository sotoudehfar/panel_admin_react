import { useContext } from "react"
import { AdminContext } from "../../../context/adminLayoutContext"
import Avatar from "./Avatar";
import SilebarGroupTitle from "./SilebarGroupTitle";
import SidbarItems from "./SidbarItems";
import { useSelector } from "react-redux";


export default function Sidebar() {
  const {showSidebar} = useContext(AdminContext)
  const userData = useSelector((state) => state.userReducer.data);
  const user = Array.isArray(userData) ? userData[0] : userData;

  return (
    <>
  <div id="sidebar_section">
      <div
        className={`mini_sidebar collapsedd bg-dark h-100 ${
          showSidebar ? "expanded" : ""
        }`}
      >
            <div className="p-0 m-0">
                <Avatar name={user?.full_name || user?.user_name || "کاربر آزاد"}
                  imagepath={user?.image || "/assets/images/avatar/image.png"}/>

                <SidbarItems targetPath={"/"}items="داشبورد" icon="fas fa-tachometer-alt" pTitles="read_"/>
             
                {/* <!-- =================================== --> */}
   
              
              <div className="sidebar_items_container">
                    <SilebarGroupTitle title="فروشگاه"  pTitles={["read_categories", "read_products", "read_brands", "read_guaranties", "read_colors", "read_discounts" ]} />
                    <SidbarItems targetPath={"/categories"} items="مدیریت گروه محصول" icon=" fas fa-stream " pTitle="read_categories"/>
                    <SidbarItems targetPath={"/products"} items="مدیریت محصول" icon="fas fa-cube" pTitle="read_products"/>
                    <SidbarItems targetPath={"/brands"} items="مدیریت برندها" icon="fas fa-copyright" pTitle="read_brands"/>               
                    <SidbarItems targetPath={"/guaranties"} items="مدیریت گارانتی ها" icon="fab fa-pagelines" pTitle="read_guarantees"/>               
                    <SidbarItems targetPath={"/colors"} items="مدیریت رنگ ها" icon="fas fa-palette" pTitle="read_colors"/>               
                    <SidbarItems targetPath={"/discounts"} items="مدیریت تخفیف ها" icon="fas fa-percentage" pTitle="read_discounts"/>               

                    {/* <!-- =================================== --> */}
                    <SilebarGroupTitle title="سفارشات و سبد"  pTitles={["read_carts", "read_orders", "read_deliveries" ]}/>
                    <SidbarItems targetPath={"/carts"} items="مدیریت سبدها" icon="fas fa-shopping-basket" pTitle="read_carts"/>               
                    <SidbarItems targetPath={"/orders"} items="مدیریت سفارشات" icon="fas fa-luggage-cart" pTitle="read_orders"/>               
                    <SidbarItems targetPath={"/deliveries"} items="مدیریت نحوه ارسال" icon="fas fa-truck-loading" pTitle="read_deliveries"/>               

                    {/* <!-- =================================== --> */}
                    <SilebarGroupTitle title="کاربران و همکاران" pTitles={["read_users","read_rolles","read_permissions"]}/>
                    <SidbarItems targetPath={"/users"} items="مشاهده کاربران" icon="fas fa-users" pTitle="read_users"/>               
                    <SidbarItems targetPath={"/rolles"} items="نقش ها" icon="fas fa-user-tag" pTitle="read_rolles"/>               
                    <SidbarItems targetPath={"/permissions"} items="مجوز ها" icon="fas fa-shield-alt" pTitle="read_permissions"/>               

                    {/* <!-- =================================== --> */}
                    <SilebarGroupTitle title="ارتباطات" pTitles={["read_questions","read_comments"]}/>
                    <SidbarItems targetPath={"/questions"} items="سوال ها" icon="fas fa-question-circle" pTitle="read_questions"/>               
                    <SidbarItems targetPath={"/comments"} items="نظرات" icon="fas fa-comment" pTitle="read_comments"/>               
    
             </div>
          </div>
        </div>
        </div>
    {/* <!-- #endregion --> */}
    </>
  )
}
