<script>
import Scrolly from "./Scrolly.svelte";
import { fade } from 'svelte/transition';

let value = $state(0);
let steps = ["Gettysburg, Pennsylvania has the most markers about the Civil War.", 
                "Gettysburg has 1,102 markers about the Civil War.", 
                "sup", "yo", "hello again","","", "eh", "eg"]
let svgs = ["/images/gettysburg-print-blank.svg", 
            "/images/gettysburg-print.svg",
            "/images/gettysburg-annotated.svg",
            "/images/birmingham-blank.svg",
            "/images/birmingham-points.svg",
            "/images/birmingham-annotated.svg",
            "/images/fremont-blank.svg",
            "/images/fremont-points.svg",
            "/images/fremont-annotated.svg",
    ]


</script>

<div class="scrolly-container">

    <div class="graphic-container">
    {#each svgs as svg, i}
        <img src = {svg}
            alt = "Gettysburg map"
            class="gettysburg-map"
            class:visible={value === i}>
    {/each}
        <!-- <img
            src="/images/gettysburg-print-blank.svg"
            alt="Blank Gettysburg map"
            class="gettysburg-map"
        />
    
        <img
            src="/images/gettysburg-print.svg"
            alt="Gettysburg map with details"
            class="gettysburg-map overlay"
            class:visible={value === 1}
        /> -->
    </div>

    <div class="narrative">
        <Scrolly bind:value>
            {#each steps as text, i}
                <div class={{ step: true, active: value === i }}>
                    <div class="step-text">
                        <p>{text}</p>
                    </div>
                </div>
            {/each}
        </Scrolly>
        <!-- <section class="step">
            <div class="text-box">
                <h2>Gettysburg</h2>
                <p>Introduce the map and historical context.</p>
            </div>
        </section>

        <section class="step">
            <div class="text-box">
                <h2>The battlefield</h2>
                <p>Explain the next part of the story.</p>
            </div>
        </section>

        <section class="step">
            <div class="text-box">
                <h2>The aftermath</h2>
                <p>Continue the narrative.</p>
            </div>
        </section> -->
    </div>

</div>

<style>
.scrolly-container {
    position: relative;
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

.gettysburg-map {
    position: absolute;
    width: 100%;
    height: 100%;
    object-fit: cover;

    opacity: 0;
    transition: opacity 1s ease;
    /* object-position: center 90% */
}

.gettysburg-map.visible {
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

.step {
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding: 0 8%;
}

.step-text {
    width: 15vw;
    background-color: white;
    padding: 2%;
    border: 2px solid rgb(49, 15, 0);
    border-radius: 6px;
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

    .gettysburg-map {
        object-fit: contain;
    }
}
</style>