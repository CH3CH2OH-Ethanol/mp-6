import { cookies } from "next/headers";
import { redirect } from "next/navigation";

type Profile = {
    login: string;
    name: string | null;
    avatar_url: string;
    html_url: string;
};

export default async function ProfilePage() {
    const cookieStore = await cookies();
    const value = cookieStore.get("profile")?.value;

    if (!value) {
        redirect("/");
    }

    const profile: Profile = JSON.parse(
        Buffer.from(value, "base64url").toString()
    );

    return (
        <main>
            <img
                src={profile.avatar_url}
                alt="GitHub avatar"
                width={120}
                height={120}
            />

            <h1>{profile.name ?? profile.login}</h1>
            <p>@{profile.login}</p>

            <a
                href={profile.html_url}
                target="_blank"
                rel="noreferrer"
            >
                View GitHub profile
            </a>
        </main>
    );
}