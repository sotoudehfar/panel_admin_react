import { useEffect, useState } from "react";
import PaginatedDataTable from "../../components/authForm/PaginatedDataTable";

import Actions from "./Actions";
import { deleteUserService, getAllPaginatedUsersService } from "../../services/users";
import { Outlet } from "react-router-dom";
import AddButtonLink from "../../components/authForm/form/AddButtonLink";
import { AlertForm, Confirm } from "../../layout/util/AlertForm";
import Roles from "./Roles";

export default function UserTables() {
 const [data, setData] = useState([]);
 const [loading, setLoading] = useState(false);
 const [searchChar,  setSearchChar] = useState("");
 const [currentPage, setCurrentPage] = useState(1);//صفحه حال حاضر
 const [countOnPage, setCountOnPage] = useState(10);// تعداد محصول در هر صفحه
 const [pageCount, setPageCount] = useState(0);// تعداد کل صفحات

 const dataInfo = [
  {field:"id", title :"#"},
  {field:"user_name", title:"نام کاربری"},
  {field:"last_name", title:" نام خانوادگی"},
  {field:"phone", title:"تلفن تماس "},
  {field:"email", title:"ایمیل"},
  {field:null, title:"جنسیت",
     elements:(rowData) => rowData.gender === 1 ?  'آقا' : 'خانم'  ,
  },
  {
  field: null,
  title: "نقش",
  elements: (rowData) => <Roles rowData={rowData}/>
},
    {field:null, title:"عملیات",
      elements: (rowData)=> <Actions rowData={rowData} handleDeleteUser={handleDeleteUser       }  />
  
  }
  ]; 
 
 const searchParams = {
    title: "جستجو",
    placeholder: "قسمتی از عنوان را وارد کنید",
    searchField: "title",
  };

const handleGetUsers = async ( page,  count,  char) =>
   {
     setLoading(true);
     const res = await getAllPaginatedUsersService(page,  count,  char);
     res && setLoading(false)
     if (res.status === 200)
     {
      const usersList = res.data?.data?.data || res.data?.data || [];
      setData(Array.isArray(usersList) ? usersList : []);
      setPageCount(res.data?.last_page || res.data?.data?.last_page || 1);

     }
   } 


 const handleSearch =(char) =>{
  setSearchChar(char)
  handleGetUsers(1, countOnPage, char)
 }

const handleDeleteUser = async (product) => {
  if (await Confirm("حذف کاربر", `آیا از حذف ${product.title} اطمینان دارید؟`)) {
    const res = await deleteUserService(product.id);
    if (res.status === 200) {
      AlertForm("انجام شد", res.data.message, "success");
      handleGetUsers(currentPage, countOnPage, searchChar);
    }
  }
};
 
  useEffect(()=>{
   handleGetUsers(currentPage, countOnPage, searchChar)

},[currentPage])
 
return (
    <>
 <PaginatedDataTable
        tableData={data}
        dataInfo={dataInfo}
        searchParams={searchParams}
        loading={loading}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        pageCount={pageCount}
        handleSearch={handleSearch}
      >
        <AddButtonLink href="/users/add-users" />
        <Outlet context={{setData}}/>
      </PaginatedDataTable>
    </>
  );
}
