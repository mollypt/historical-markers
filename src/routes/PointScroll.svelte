<script>
import Scrolly from "./Scrolly.svelte";
import { fade } from 'svelte/transition';

let value = $state(0);
let steps = ["Historical markers trace Lewis & Clark's westward expedition...",
            "...and the Trail of Tears.",
            "They show that 9/11 appears well beyond New York...",
            "...but that the Underground Railroad is sparsely marked in the South."]
let images = ["/images/lewisclark.png",
            "/images/trail-of-tears.png",
            "/images/9:11.png",
            "/images/urr.png"
             ]


</script>

<div class="scrolly-container">

    <div class="graphic-container">
    {#each images as image, i}
        <img src = {image}
            alt = "Map"
            class="map"
            class:visible={value === i}
            >
    {/each}
    </div>

    <div class="steps-container">
        <Scrolly bind:value>
            {#each steps as text, i}
                <div class={{ step: true, active: value === i }}>
                    <div class="step-text">
                        <p>{text}</p>
                    </div>
                </div>
            {/each}
        </Scrolly>

    </div>

</div>

<style>
.scrolly-container {
    position: relative;
    display: flex;
    flex-direction: row;
}

.graphic-container {
    position: sticky;
    top: 0;
    height: 100vh;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 0;
    overflow: hidden;
    /* background-color: blue; */
}

.map {
    position: absolute;
    width: 85%;
    height: auto;
    object-fit: contain;
    opacity: 0;
    transition: opacity 1s ease;
    /* object-position: center 90% */
}

.map.visible {
    opacity: 1;
}

.overlay {
    opacity: 0;
    transition: opacity 1s ease;
}

.overlay.visible {
    opacity: 1;
}

/* Narrative on top of map */
.narrative {
    position: relative;
    z-index: 1;
    margin-top: -100vh;
    pointer-events: none;
}

.steps-container {
    flex: 0 0 27%;
    min-width: 0;
    z-index: 10;
}

.step {
    min-height: 80vh;
    width: 100%;
    display: flex;
    box-sizing: border-box;
}

.step:last-child {
    min-height: 150svh;
}

.step-text {
    width: 100%;
    margin: auto;
    padding: 0.5rem 3rem 0rem .5rem;
    font-size: 1.25rem;
    color: black;
    text-align: left;
    transition: background 500ms ease;
    font-family: "franklin-gothic-urw", "Inter";
}

.step.active .step-text {
    background: white;
    color: black;
}
/* Mobile */
@media (max-width: 700px) {
    .step {
        justify-content: center;
        align-items: flex-end;
        padding: 2rem 1rem;
    }

    .text-box {
        width: 100%;
        padding: 1.25rem;
    }

    .map {
        object-fit: contain;
    }
}
</style>