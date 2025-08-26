import React from 'react'
import styled from 'styled-components'
import { Link } from 'react-router-dom'
import  { useEffect, useState } from "react";
import { auth, db } from "./firebase";
import { toast } from 'react-toastify';

let photo="";

function Header() {
  const [showImage, setShowImage] = useState(false);
  const [loading, setLoading] = useState(true); // Track loading state
  const [photo, setPhoto] = useState("/images/profileImage.png"); // Default image
  const [UserDetails,setUserDetails] = useState(null);

      const fetchUserData= async()=>{
        setLoading(true); 
          auth.onAuthStateChanged(async(user)=>{
              setUserDetails(user);
              setLoading(false); 
              console.log("In fetchUserData");
          });
      };

      useEffect(() => {
        if (!loading && UserDetails) {
          // Only trigger delay AFTER userDetails is fully fetched
          setTimeout(() => {
            setPhoto(UserDetails.photoURL || "/images/profileImage.png");
            setShowImage(true);
          }, 0); // 2 seconds delay
        }
        fetchUserData();
      }, [loading, UserDetails]);

   async function handleLogout(){
      try{
          await auth.signOut();
          toast.success("Logging Out....", {
                   position: "top-center",
                 });
                 setTimeout(() => {
                   window.location.href = "/";
                 }, 1000);
      } catch(error){
          console.log("Error logging out:" , error.message);
      }
    }
  return (
    <Nav>
        <Logo src="/images/logo.svg"/>
        <NavMenu>
            <a href="/Home" style={{ textDecoration: "none" , color: "inherit" }}>
              <img src="/images/home-icon.svg"/>
              <span>HOME</span>
            </a>
            <a>
              <img src="/images/search-icon.svg"/>
              <span>SEARCH</span>
            </a>
            <a>
              <img src="/images/watchlist-icon.svg"/>
              <span>WATCHLIST</span>
            </a>
            <a>
              <img src="/images/original-icon.svg"/>
              <span>ORIGINALS</span>
            </a>
            <a>
              <img src="/images/movie-icon.svg"/>
              <span>MOVIE</span>
            </a>
            <a>
              <img src="/images/series-icon.svg"/>
              <span>SERIES</span>
            </a>
        </NavMenu>
        <SignOut>
        {showImage ? <UserImage src={photo} /> : <Placeholder />}
        <Dropdown>
          <span onClick={handleLogout}>Log Out</span>
        </Dropdown>
        </SignOut>
       
    </Nav>
  )
}

export default Header

const Nav = styled.nav`
    height: 70px;
    background: #090b13;
    display:flex;
    align-items : center;
    padding: 0px 36px;
    overflow-x: hidden;
`

const Logo = styled.img`
    width: 80px;
`
const NavMenu = styled.div`
    display: flex;
    flex: 1;
    margin-left: 25px;
    align-items: center;
      a{
        display: flex;
        align-items: center;
        padding: 0px 12px;
        cursor: pointer;

          img{
            height: 20px;
          }

          span{
            font-size: 13px;
            letter-spacing: 1.42px;
            position: relative;

            &:after{
                content: "";
                height: 2px;
                background: white;
                position: absolute;
                left: 0;
                right: 0;
                bottom: -6px;
                opacity: 0;
                transform-origin: left center;
                transition: all 250ms cubic-bezier(0.25,0.46,0.45,0.94) 0s;
                transform:scaleX(0);
            }
          }
          &:hover{
            span:after{
              transform: scaleX(1);
              opacity: 1;
            }
          }
      }
`

const UserImage = styled.img`
    height: 100%;
`

const Dropdown = styled.div`
position: absolute;
top: 70px;
right: 10px;
background: rgb(19, 19, 19);
border: 1px solid rgba(151, 151, 151, 0.34);
border-radius: 4px;
box-shadow: rgb(0 0 0 / 50 ) 0px 0px 18px 0px;
padding: 10px;
font-size: 14px;
letter-spacing: 3px;
width: 100px;
opacity: 0;
  visibility: hidden; /* Hides dropdown but still takes space */
  transition: opacity 0.5s ease-in-out, visibility 0.5s ease-in-out;
cursor: pointer;
z-index: 1;
`

const SignOut = styled.div`
  height: 48px;
  width: 48px;
  display: flex;
  cursor: pointer;
  align-items: center;
  justify-content: center;
    ${UserImage} {
    border-radius: 50%;
    width: 100%;
    height: 100%;
    }
     &:hover ${Dropdown}, 
  ${Dropdown}:hover { 
    opacity: 1;
    visibility: visible;
  }
`
const Placeholder = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: #ccc; /* Placeholder color */
`;

