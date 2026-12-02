import PermitionsTable from "./PermissionsTable";


export default function Permissions() {
  return (
      <div
        id="manage_permission_section"
        className="manage_permission_section main_section"
      >
        <h4 className="text-center my-3">مدیریت مجوزها</h4>
        <PermitionsTable />
      </div>  )
}

