import type { APIRoute } from "astro";

// ? Prerendered by default.

export const GET = (({ request }) => {
    // ! The resquest won't contain any data sent by the client
    // ! since it's executed only once at built time.
    console.log({ request });
    
    const person = {
        name: 'John Doe',
        age: 30
    };

    return new Response(JSON.stringify(person), {
        status: 200,
        headers: {
            'Content-Type': 'application/json'
        }
    });
}) satisfies APIRoute;