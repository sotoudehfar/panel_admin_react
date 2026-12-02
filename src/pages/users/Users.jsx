import UserTables from "./UserTables";


export default function Users() {
  return (
   <>
     <div id="manage_user_section" className="manage_user_section main_section">
            <h4 className="text-center my-3">مدیریت کاربران</h4>
         <UserTables/>
        </div>

</>

  )
}
