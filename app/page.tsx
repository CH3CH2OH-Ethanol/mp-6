"use client";

import styled from "styled-components";

const Page = styled.main`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;

  padding: 5vh 8vw;
  box-sizing: border-box;

  background-color: #dce6f2;
`;

const Card = styled.section`
  width: 500px;
  max-width: 80vw;

  padding: 40px;

  background-color: white;

  border: 2px solid black;
  border-radius: 10px;

  text-align: center;

  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.01);
  }
`;

const Title = styled.h1`
  margin-top: 0;

  font-size: calc(24px + 1vw);
`;

const Description = styled.p`
  margin: 20px 0 30px;

  font-size: calc(14px + 0.3vw);
  line-height: 1.5;
`;

const LoginButton = styled.a`
  display: inline-block;

  padding: 12px 28px;

  background-color: #222;
  color: white;

  border: 2px solid black;
  border-radius: 10px;

  font-size: calc(14px + 0.2vw);
  font-weight: bold;

  text-decoration: none;

  transition:
      transform 0.2s ease,
      background-color 0.2s ease;

  &:hover {
    transform: scale(1.03);
    background-color: #444;
  }
`;

const Note = styled.p`
  margin-bottom: 0;
  margin-top: 25px;

  font-size: calc(11px + 0.15vw);
`;

export default function Home() {
  return (
      <Page>
        <Card>
          <Title>GitHub OAuth Demo</Title>

          <Description>
            Sign in with GitHub to view your basic account information.
          </Description>

          <LoginButton href="/api/auth/login">
            Sign in with GitHub
          </LoginButton>

          <Note>
            This application only requests read access to your basic GitHub profile.
          </Note>
        </Card>
      </Page>
  );
}