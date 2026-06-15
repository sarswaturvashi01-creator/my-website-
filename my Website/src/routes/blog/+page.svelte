<script>
    import data from '$lib/assets/data.json';
    const blogs = data.blogs;
</script>

<h1 style="margin-left: 20px;">Our Blogs</h1>

{#each blogs as item}
    <div style="border:1px solid black; padding:20px; margin:20px;">
        <p><strong>ID:</strong> {item.id}</p>
        <h2>{item.title}</h2>
        <p><strong>Author:</strong> {item.author}</p>
        <p><strong>Date:</strong> {item.date}</p>
        <p><strong>Category:</strong> {item.category}</p>
        
        <img src={item.image} alt={item.title} width="300" />
        
        <p><strong>Description:</strong> {item.description}</p>
        
       <a href="/{item.id}" style="display: inline-block; margin-top: 10px; color: blue; font-weight: bold;">Read Full Post</a>
    </div>
{/each}