<script>
    import story from "../data/story.json"

    let { section } = $props()
    let copy = $derived(story[section] ?? [])
    $inspect(copy, section, story)
</script>
    {#each copy as paragraph, i}
        <p class="paragraph">{paragraph}</p>
    {/each}

<style>

.paragraph {
    font-family: "franklin-gothic-urw", "Inter";
    width: 45svw;
    margin: auto;
    margin-bottom: 10px;
}

@media screen and (max-width: 700px) {
    .paragraph {
        width: 80svw;
    }
}
</style>