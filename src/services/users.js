import httpService from "./httpService";

export const getAllPermissionsService = () => {
  return httpService("/admin/permissions", "get");
};

export const getAllRolesService = () => {
  return httpService("/admin/roles", "get");
};

export const getAllPaginatedUsersService = (page, countOnPage, searchChar) => {
  return httpService(`/admin/users?page=${page}&count=${countOnPage}&searchChar=${searchChar}`, "get");
};

export const getAllUsersService = () => {
  return httpService("/admin/users", "get");
};

export const addNewRoleService = (data) => {
  return httpService("/admin/roles", "post", data);
};

export const addNewUserService = (data) => {
  return httpService("/admin/users", "post", data);
};
// دریافت اطلاعات یک نقش خاص بر اساس شناسه
export const getSingleUserService = (userId) => {
    return httpService(`/admin/users/${userId}`, "get");
};

export const getSingleRolleService = (rolleId) => {
    return httpService(`/admin/rolles/${rolleId}`, "get");
};
// ویرایش مشخصات یک نقش
export const editRoleService = (roleId, data) => {
    return httpService(`/admin/roles/${roleId}`, "put", data);
};

// حذف یک نقش
export const deleteRoleService = (roleId) => {
    return httpService(`/admin/roles/${roleId}`, "delete");
};

// ویرایش دسترسی‌های (Permissions) یک نقش
export const editRolePermissionsService = (roleId, data) => {
    return httpService(`/admin/roles/${roleId}/permissions`, "put", data);
};


export const editUserService = (userId, data) => {
  return httpService(`/admin/users/${userId}`, "put", data);
};

export const deleteUserService = (userId) => {
  return httpService(`/admin/users/${userId}`, "delete");
};
