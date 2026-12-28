<script>
    import Line from "./Line.svelte";

    const smallMultipleCategories = [
        
        "Industry & Commerce",
        "Settlements & Settlers",

        "Churches & Religion",
        "War, US Civil",
        "African Americans",
        "Railroads & Streetcars",
        "Colonial Era",
        "Native Americans",
        "Roads & Vehicles",
        "Agriculture",
        "Sports",
        "Civil Rights",
        "Air & Space",
        "Exploration",
        "9/11 Attacks",
    ];

    let hoveredIndex = $state(null);
</script>

<div class='small-multiples'>
    {#each smallMultipleCategories as category, i}
    <div class="small-line-container">
        <Line
          category={category}
          animate={false}
          {hoveredIndex}
          onHover={(index) => hoveredIndex = index}
      />
    </div>
    {/each}
</div>

<style>

.small-multiples {
      display: grid;
      width: 75%;
      margin: auto;
      grid-template-columns: repeat(3, 1fr);
      justify-items: center;
      row-gap: 30px;
    }

.small-line-container {
    width: 290px;
    height: 240px;
}

@media screen and (max-width: 700px) {
    .small-multiples {
      width: 80%;
      margin: auto;
      display: flex;
       flex-direction: column;
 }
}
</style>