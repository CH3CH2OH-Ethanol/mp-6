import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import ProfileCard from "@/components/ProfileCard";
import {Suspense} from "react";
import {Profile} from "@/types/profile";

export default function ProfilePage() {
    return (
        <Suspense fallback={<p>Loading profile...</p>}>
            <ProfileContent />
        </Suspense>
    );
}

async function ProfileContent() {
    const cookieStore = await cookies();
    const value = cookieStore.get("profile")?.value;

    if (!value) {
        redirect("/");
    }

    const profile: Profile = JSON.parse(
        Buffer.from(value, "base64url").toString()
    );

    return <ProfileCard profile={profile} />;
}