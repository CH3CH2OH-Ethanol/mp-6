import {cookies} from "next/headers";
import {NextResponse} from "next/server";
import {Profile} from "@/types/profile";

export async function GET(request: Request){
    const url = new URL(request.url);

    const code = url.searchParams.get('code');
    if (!code){
        return new Response("Missing authorization code", {status: 400});
    }

    const cookieStore = await cookies();
    const savedState = cookieStore.get("oauth_state")?.value;
    const returnedState = url.searchParams.get('state');
    if (!savedState || !returnedState || savedState !== returnedState){
        return new Response("Invalid OAuth state", {status: 400});
    }

    const codeVerifier = cookieStore.get("oauth_code_verifier")?.value;
    if (!codeVerifier){
        return new Response("Missing PKCE verifier", {status: 400});
    }

    const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers:{
            Accept: "application/json",
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
            client_id: process.env.GITHUB_CLIENT_ID!,
            client_secret: process.env.GITHUB_CLIENT_SECRET!,
            code,
            redirect_uri: process.env.REDIRECT_URI!,
            code_verifier: codeVerifier,
        }),
    });

    if (!tokenResponse.ok){
        return new Response(`Token exchange failed`, {status: 500});
    }
    const token = await tokenResponse.json();

    // GitHub REST API
    const userResponse = await fetch("https://api.github.com/user", {
        headers: {
            Authorization: `Bearer ${token.access_token}`,
            Accept: "application/vnd.github+json",
        }
    })

    if (!userResponse.ok){
        return new Response(`Failed to fetch GitHub user`, {status: 500});
    }

    const user = await userResponse.json();
    console.log(user);

    const profile: Profile = {
        login: user.login,
        avatar_url: user.avatar_url,
        html_url: user.html_url,
    }

    const cookieOptions = {
        httpOnly: true,
        sameSite: 'lax' as const, // GitHub to server is Cross Site
        secure: process.env.NODE_ENV === 'production',
        maxAge: 10*60,
        path: "/"
    }

    const response = NextResponse.redirect(new URL("/profile", request.url));

    response.cookies.set("profile", Buffer.from(JSON.stringify(profile)).toString("base64url"), cookieOptions)

    response.cookies.delete("oauth_state");
    response.cookies.delete("oauth_code_verifier");

    return response;
}