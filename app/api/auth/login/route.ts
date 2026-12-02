import {createHash, randomBytes} from "node:crypto";
import {NextResponse} from "next/server";

function randomBase64Url(bytes = 32){
    return randomBytes(bytes).toString('base64url');
}

export async function GET(){
    const state = randomBase64Url();

    // PKCE
    const codeVerifier = randomBase64Url();
    const codeChallenge = createHash("sha256").update(codeVerifier).digest("base64url");

    const params = new URLSearchParams({
        client_id: process.env.GITHUB_CLIENT_ID!,
        redirect_uri: process.env.REDIRECT_URI!,
        state,
        code_challenge: codeChallenge, // PKCE
        code_challenge_method: "S256", // PKCE
        scope: "read:user",
    });

    const authUrl = `https://github.com/login/oauth/authorize?${params.toString()}`;

    const response = NextResponse.redirect(authUrl);

    const cookieOptions = {
        httpOnly: true,
        sameSite: 'lax' as const, // GitHub to server is Cross Site
        secure: process.env.NODE_ENV === 'production',
        maxAge: 10*60,
        path: "/"
    }

    response.cookies.set("oauth_state", state, cookieOptions);
    response.cookies.set("oauth_code_verifier", codeVerifier, cookieOptions);

    return response;
}