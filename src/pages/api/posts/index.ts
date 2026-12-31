import { getCollection, getEntry } from "astro:content";
import type { APIRoute } from "astro";

// ? When using `output: static` (default) 
// ? disabling prerender in a file will make it
// ? an actual server endpoint that will return on-demand content.
// ? See: https://docs.astro.build/en/guides/on-demand-rendering/#enabling-on-demand-rendering
export const prerender = false;

export const GET = (async ({ request }) => {
    const url = new URL(request.url);
    const postId = url.searchParams.get('id');
    if (postId) {
        const post = await getEntry('blog', postId);
        if (!post) return new Response(`No post found with id: ${postId}`, { status: 404 });
        return new Response(JSON.stringify(post), {
            status: 200,
            headers: {
                'Content-Type': 'application/json'
            }
        });
    }

    const posts = await getCollection('blog');
    return new Response(JSON.stringify(posts), {
        status: 200,
        headers: {
            'Content-Type': 'application/json'
        }
    });
}) satisfies APIRoute;