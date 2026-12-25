import { SEND_USER_REQUEST, RECEIVE_USER_RESPONSE, RECEIVE_USER_ERROR } from "./userType"

export const sendUserRequest = () => {
    return {
        type: SEND_USER_REQUEST
    }
}

export const receiveUserResponse = (data) => {
    return {
        type: RECEIVE_USER_RESPONSE,
        payload: data
    }
}

export const receiveUserError = (error) => {
    return {
        type: RECEIVE_USER_ERROR,
        payload: error
    }
}

//  export const getRolesActionRedux = () => {
//     return (dispatch, state) => {
//         dispatch(sendRolesRequest())
//         getUserServices().then(res => {
//             dispatch(receiveRolesResponse(res.data.roles));
//         }).catch(error => {
//             dispatch(receiveRolesError(error.message))
//         })
//     }
// }
