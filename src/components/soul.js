import React from 'react'
import styled from 'styled-components'
import { useEffect } from "react";

function Soul() {

  useEffect(() => {
              window.scrollTo(0, 0); // Scroll to the top on component mount
            }, []);
  
      return (
          <Container>
              <Background>
                  <img src='https://prod-ripcut-delivery.disney-plus.net/v1/variant/disney/56EEBB17CC25C9FE16E334C34EF96BF7D91EC9BA3B438F88FB24E1C2AE785E03/scale?width=1440&aspectRatio=1.78&format=jpeg'/>
              </Background>
              <Imagetitle>
                  <TitleImage>
                  <img src='https://prod-ripcut-delivery.disney-plus.net/v1/variant/disney/E837DDE901CD036DD87A00F2D63E2F2458FAA798E62BE91F973AECCEA313A67E/scale?width=1440&aspectRatio=1.78'/>
                  </TitleImage>
              <Controls>
              <PlayButton>
                  <img src='/images/play-icon-black.png'/>
                  <span>PLAY</span>
              </PlayButton>
              <TrailerButton>
              <img src='/images/play-icon-white.png'/>
              <span>Trailer</span>
              </TrailerButton>
              <AddButton>
                  <span>+</span>
              </AddButton>
              <GroupWatchButton>
                  <img src='/images/group-icon.png'/>
              </GroupWatchButton>
              </Controls>
              <SubTitle>
              2020 • 1h 49m • Family, Comedy, Fantasy, Animation, Music
              </SubTitle>
              <Description>
              Jamie Foxx leads an all-star cast in this hilarious, heart-filled adventure. Pixar’s 'Soul' introduces Joe, who lands the gig of his life at the best jazz club in town. But one misstep lands Joe in a fantastical place: The Great Before. There, he teams up with soul 22 (Tina Fey), and together they find the answers to some of life’s biggest questions.
              </Description>
              </Imagetitle>
          </Container>
        )
}

const Container = styled.div`
    min-height: calc(100vh - 70px);
    padding: 0 calc(3.5vw + 5px);
    position: relative;
`

const Background = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: -1;
    opacity: 0.8;

    img{
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

`

const Imagetitle = styled.div`
    height: 30vh;
    width: 36vw;
    min-height: 170px;
    min-width: 200px;
    margin-top: 30px;
    img{
        width: 100%;
        height: 100%;
        object-fit: contain;
    }
`

const Controls = styled.div`
    display: flex;
    align-items: center;
`
const PlayButton = styled.button`
    border-radius: 4px;
    font-size: 15px;
    padding: 0px 24px;
    margin-right:22px;
    display: flex;
    align-items: center;
    height: 56px;
    background: rgb(249,249,249);
    border: none;
    letter-spacing: 1.8px;
    cursor: pointer;

    &:hover{
        background: rgb(152, 152, 152);
    }
`
const TrailerButton = styled(PlayButton)`
    background: rgba(0,0,0,0.3);
    border: 1px solid rgb(249, 249, 249);
    color: rgb(249, 249, 249);
    text-transform: uppercase;
`
const AddButton = styled.button`
    width: 44px;
    height: 44px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid white;
    background: rgba(0,0,0,0.6);
    cursor: pointer;
    margin-right: 16px;

    span{
        font-size: 30px;
        color: white;
    }
`
const GroupWatchButton = styled(AddButton)`
    background: rgb(0,0,0);
    img{
        margin-left: -1px;
    }
`

const SubTitle =styled.div`
    color: rgb(249,249,249);
    font-size: 15px;
    min-height: 20px;
    margin-top: 26px;
`

const Description = styled.div`
    line-height: 1.4;
    font-size: 20px;
    margin-top: 16px;
    color: rgb(249,249,249);

`

const TitleImage = styled.div`
    margin-left: -20px;
`

export default Soul
