export default function Avatar({ name, imagepath }) {
  return (
    <>
      {/* اضافه شدن align-items-center به والد */}
      <div className="pt-1 pb-2 d-flex flex-column align-items-center avatar_li position-relative mb-3">
        {/* اضافه شدن mx-auto و d-inline-block به باکس عکس */}
        <span className="avatar_box mx-auto d-inline-block">
          <img className="w-100 h-100 rounded-circle" src={imagepath} alt={name}/>
        </span>
        <div className="sidebar_avatar_name text-center hiddenable w-100 mt-1">
          {name}
        </div>
      </div>
    </>
  );
}
