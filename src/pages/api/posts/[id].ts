import type { APIRoute } from "astro";
import { getEntry } from "astro:content";

export const prerender = false;

export const GET = (async ({ params }) => {
    const { id } = params;

    const post = await getEntry('blog', id!);
    
    if (!post) return new Response(`No post found with id: ${id}`, { status: 404 });
    
    return new Response(JSON.stringify(post), {
        status: 200,
        headers: {
            'Content-Type': 'application/json'
        }
    });
}) satisfies APIRoute;

export const POST = (async ({ request }) => {
    const body = await request.json()

    return new Response(JSON.stringify({ method: 'POST', ...body }), {
        status: 200,
        headers: {
            'Content-Type': 'application/json'
        }
    })
}) satisfies APIRoute;

export const PUT = (async ({ request }) => {
    const body = await request.json()

    return new Response(JSON.stringify({ method: 'PUT', ...body }), {
        status: 200,
        headers: {
            'Content-Type': 'application/json'
        }
    })
}) satisfies APIRoute;

export const PATCH = (async ({ request }) => {
    const body = await request.json()

    return new Response(JSON.stringify({ method: 'PATCH', ...body }), {
        status: 200,
        headers: {
            'Content-Type': 'application/json'
        }
    })
}) satisfies APIRoute;

export const DELETE = (async ({ params }) => {
    const { id } = params;

    return new Response(JSON.stringify({ method: 'DELETE', id: id }), {
        status: 200,
        headers: {
            'Content-Type': 'application/json'
        }
    })
}) satisfies APIRoute;