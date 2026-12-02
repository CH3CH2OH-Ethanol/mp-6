import Link from "next/link";
import styled from "styled-components";
import AccountPanel from "@/components/AccountPanel";
import type {Profile} from "@/types/profile";

const Avatar = styled.img`
    display: block;
    width: 112px;
    height: 112px;
    margin-bottom: 20px;

    object-fit: cover;
    border: 2px solid rgb(51 53 59);
    border-radius: 50%;
`;

const ButtonGroup = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
`;

export default function ProfileCard({profile}: {profile: Profile}) {
    return (
        <AccountPanel>
            <Avatar
                src={profile.avatar_url}
                alt={`${profile.login}'s GitHub avatar`}
            />

            <h1>@{profile.login}</h1>

            <ButtonGroup>
                <a href={profile.html_url} target="_blank" rel="noreferrer">
                    View GitHub Profile
                </a>
                <Link className="secondary" href="/">Back Home</Link>
            </ButtonGroup>
        </AccountPanel>
    );
}
