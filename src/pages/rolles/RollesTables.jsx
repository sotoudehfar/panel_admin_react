import  { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import PaginatedTable from "../../components/PaginatedTable";
import AddButtonLink from "../../components/authForm/form/AddButtonLink";
import { AlertForm, Confirm } from "../../layout/util/AlertForm";
import { deleteRoleService, getAllRolesService } from "../../services/users";
import Actions from "./Actions";


export default function RollesTables() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const dataInfo = [
    { field: "id", title: "#" },
    { field: "title", title: "عنوان" },
    { field: "description", title: "توضیحات" },
    {
      field: null,
      title: "عملیات",
      elements: (rowData) => (
        <Actions
          rowData={rowData}
          handleDeleteRole={handleDeleteRole}
        />
      ),
    },
  ];
const searchParams = {
  title: "جستجو",
  placeholder: "قسمتی از عنوان را وارد کنید",
  searchField: "title",
};


 const handleGetAllRoles = async () => {
    setLoading(true);
    try {
      const res = await getAllRolesService();
      if (res?.status === 200) {
        setData(res.data.data);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteRole = async (rowData) => {
    const confirmed = await Confirm(rowData.title,"آیا از حذف این نقش مطمئن هستید؟");
    if (confirmed){
      const res = await deleteRoleService(rowData.id)
      console.log(res.status)
      if (res.status === 200){
        AlertForm("انجام شد",res.data.mesage,"success")
        setData(old=>old.filter(d=>d.id!=rowData.id))
      }
  } 


  };

useEffect(() => {
  handleGetAllRoles();
}, []);

return (
  <PaginatedTable
    data={data}
    dataInfo={dataInfo}
    numOfPage={8}
    searchParams={searchParams}
    loading={loading}
  >
    <AddButtonLink href="/rolles/add-rolle" />
    <Outlet context={{ setData }} />
  </PaginatedTable>
);
};

