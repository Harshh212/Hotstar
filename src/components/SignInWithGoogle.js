import { GoogleAuthProvider, signInWithPopup, setPersistence, browserSessionPersistence } from "firebase/auth";
import React, { useState } from "react";
import styled from "styled-components";
import { auth } from "./firebase";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function SignInWithGoogle() {
  const [loading, setLoading] = useState(false); // Track loading state

  async function GoogleLogIn() {
    setLoading(true); // Disable button while authenticating

    try {
      await setPersistence(auth, browserSessionPersistence); // Set session persistence
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);

      if (result.user) {
        toast.success("User logged in successfully", {
          position: "top-center",
        });
        setTimeout(() => {
          window.location.href = "/Home";
        }, 1000);
      }
    } catch (error) {
      console.error("Login Error:", error.message);
      
      if (error.code === "auth/cancelled-popup-request") {
        toast.warning("Multiple login attempts detected. Please try again.", {
          position: "top-center",
        });
      } else if (error.code === "auth/popup-closed-by-user") {
        toast.info("Login popup closed. Please try again.", {
          position: "top-center",
        });
      } else {
        toast.error("Login failed. Please try again later.", {
          position: "top-center",
        });
      }
    } finally {
      setLoading(false); // Re-enable button after authentication
    }
  }

  return (
    <Container>
      <button onClick={GoogleLogIn} disabled={loading}>
        {loading ? "Logging in..." : <img src="/images/google.png" alt="Sign in with Google" />}
      </button>
    </Container>
  );
}

const Container = styled.div`
  position: absolute;
  right: 50px;
  top: 20px;
  height: 40px;
  width: 150px;
  
  button {
    border: none;
    background: transparent;
    cursor: pointer;
    padding: 0;
    height: 100%;
    width: 100%;

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  img {
    height: 100%;
    width: 100%;
    object-fit: cover;
  }
`;

export default SignInWithGoogle;
