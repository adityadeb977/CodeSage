import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

const LoginButton = ({ setUser }) => {
  return (
    <GoogleLogin
      onSuccess={(credentialResponse) => {
        const user = jwtDecode(
          credentialResponse.credential
        );

        setUser(user);

localStorage.setItem(
  "codesageUser",
  JSON.stringify(user)
);
      }}
      onError={() => {
        console.log("Login Failed");
      }}
    />
  );
};

export default LoginButton;