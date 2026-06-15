<script>
     let { data } = $props();
</script>

<h1>{data.post.title}</h1>

<p><strong>Author:</strong> {data.post.author}</p>

<img
    src={data.post.image}
    alt={data.post.title}
    width="300"
/>

<p>
    <strong>Content:</strong>
</p>

<p>{data.post.content}</p>

<a href="/">← Back</a>