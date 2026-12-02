import styled from "styled-components";
import AccountPanel from "@/components/AccountPanel";

const Note = styled.small`
    display: block;
    margin-top: 20px;

    color: rgb(160 163 170);
    font-size: calc(12px + .15vw);
    line-height: 1.5;
`;

export default function Home() {
    return (
        <AccountPanel>
            <h1>GitHub OAuth Demo</h1>
            <p>Sign in with GitHub to view your basic account information.</p>

            <a href="/api/auth/login">Sign in with GitHub</a>

            <Note>
                This application only requests read access to your basic GitHub profile.
            </Note>
        </AccountPanel>
    );
}
