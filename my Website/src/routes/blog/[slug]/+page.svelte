<script>
    import data from '$lib/assets/data.json';
    
    let selectedPost = null; 
</script>

{#if selectedPost}
    <div style="padding: 20px;">
        <button on:click={() => selectedPost = null}>← Back to All Blogs</button>
        
        <h1>{selectedPost.title}</h1>
        <p><strong>Author:</strong> {selectedPost.author}</p>
        <img src={selectedPost.image} alt={selectedPost.title} width="300" />
        
        <p style="margin-top: 20px;">
            <strong>Content:</strong><br/>
            {selectedPost.content}
        </p>
    </div>

{#else}
    <h1 style="padding-left: 20px;">Our Blogs</h1>

    {#each data.blogs as item}
        <div style="border: 1px solid black; padding: 20px; margin: 20px;">
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            
            <button on:click={() => selectedPost = item}>Read Full Post</button>
        </div>
    {/each}
{/if}