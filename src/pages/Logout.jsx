import { useMutation } from "@tanstack/react-query";
import { logout } from "../components/AuthService";
import { toast } from "react-toastify";

const Logout = () => {
  const mutation = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      toast.success("Logged out successfully!");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return (
    <button onClick={() => mutation.mutate()} disabled={mutation.isLoading}>
      {mutation.isLoading ? "Logging out..." : "Logout"}
    </button>
  );
};

export default Logout;
