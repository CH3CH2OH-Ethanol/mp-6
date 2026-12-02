import type {ReactNode} from "react";
import styled from "styled-components";

const StyledMain = styled.main`
    width: 90%;
    max-width: 1400px;
    min-height: 100svh;

    margin: 0 auto;
    padding: 20px 0;

    display: flex;
    align-items: center;
    justify-content: center;

    & > section{
        width: 100%;
        max-width: 540px;
        padding: 32px;

        background-color: rgb(25 26 28);
        border-radius: 10px;
    }

    & h1{
        margin: 0 0 15px;
        font-size: calc(24px + .8vw);
        overflow-wrap: anywhere;
    }

    & p{
        margin: 0 0 20px;
        color: rgb(186 188 193);
        font-size: calc(14px + .25vw);
        line-height: 1.5;
    }

    & a{
        display: inline-block;
        padding: 10px 20px;

        background-color: rgb(53 72 131);
        border-radius: 10px;

        color: inherit;
        font-size: calc(13px + .2vw);
        line-height: 1.5;
        text-decoration: none;
    }

    & a:hover{
        background-color: rgb(65 86 153);
    }

    & a.secondary{
        background-color: rgb(38 40 44);
    }

    & a.secondary:hover{
        background-color: rgb(51 53 59);
    }

    & a:focus-visible{
        outline: 2px solid rgb(142 175 249);
        outline-offset: 2px;
    }

    @media screen and (max-width: 600px){
        & > section{
            padding: 20px;
        }
    }
`;

export default function AccountPanel({children}: {children: ReactNode}) {
    return (
        <StyledMain>
            <section>{children}</section>
        </StyledMain>
    );
}
