import data from '$lib/assets/data.json';

export function load({ params }) {
    const post = data.blogs.find(
        (blog) => blog.id === Number(params.id)
    );

    return {
        post
    };
}