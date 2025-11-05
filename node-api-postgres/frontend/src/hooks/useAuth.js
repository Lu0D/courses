import api from "../utils/api";
import useFlashMessage from "./useFlashMessage";

export default function useAuth() {
  const { setFlashMessage } = useFlashMessage();

  async function home(user) {
    let msgText = "Cadastro Realizado com sucesso!";
    let msgType = "success";

    try {
      const data = await api.post("/users/create", user).then((response) => {
        return response.data;
      });
    } catch (error) {
      msgText = error.response.data.message;
      msgType = "error";
    }

    setFlashMessage(msgText, msgType);
  }
  return { home };
}
