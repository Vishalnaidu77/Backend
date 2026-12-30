import { useForm } from "react-hook-form"
import { useNavigate } from "react-router"
import { axiosInstance } from "../../../config/axiosInstance"
import { useDispatch } from "react-redux"
import { addUser } from "../AuthState"

const useAuth = () => {
    const {
        register,
        handleSubmit,
        clearErrors,
        setError,
        formState: { errors, isSubmitting }
    } = useForm()

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleLogin = async (data) => {
        const res = await axiosInstance.post("/api/auth/login", data)
        dispatch(addUser(res.data.user))
        return res.data
    }

    const handleRegister = async (data) => {
        const res = await axiosInstance.post("/api/auth/register", data)
        dispatch(res.data.user)
        return res.data
    }

    return {
        handleSubmit,
        clearErrors,
        errors,
        isSubmitting,
        setError,
        handleLogin,
        handleRegister,
        navigate,
        register
    }
}

export default useAuth;