import data from '$lib/assets/data.json';

export function load({ params }) {
    // URL ke slug (ID) ko aapke JSON file ke ID se match kar rahe hain
    const blogPost = data.blogs.find(item => String(item.id) === params.slug);

    return {
        post: blogPost
    };
}