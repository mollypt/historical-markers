<script>
import Scrolly from "./Scrolly.svelte";
import { asset } from '$app/paths';


let value = $state(0);
let steps = ["Historical markers trace Lewis & Clark's westward expedition...",
            "...and the Trail of Tears.",
            "They show that 9/11 appears well beyond New York...",
            "...but that the Underground Railroad is sparsely marked in the South."]
let images = ["/images/lewisclark.png",
            "/images/trailoftears.png",
            "/images/911.png",
            "/images/undergroundrailroad.png"
             ]

let labels = [
    "Lewis & Clark's Westward Expedition",
    "Trail of Tears",
    "9/11",
    "The Underground Railroad"
]

let counts = [
    "2,471",
    "627",
    "556",
    "2,587"
]
</script>

<div class="scrolly-container">

    <div class="graphic-container">
    {#each images as image, i}
        <div class= "label" class:visible={value === i}>
            <span class="category">{labels[i]}</span>
            <span class="count">{counts[i]} markers</span>
        </div>
        <img src = {asset(image)}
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

.label {
    position: absolute;
    top: 5%;
    left: 50%;
    opacity: 0;
    transform: translate(-50%, 0%);
    z-index: 20;
    font-size: large;
}


.label.visible {
    opacity: 1
}

.category {
    font-weight: 500;
}

.count {
    color: gray;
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
}

.map {
    position: absolute;
    width: 95%;
    height: auto;
    object-fit: contain;
    opacity: 0;
    transition: opacity 1s ease;
    filter: drop-shadow(0px 2px 2px rgba(0, 0, 0, 0.10));

    /* object-position: center 90% */
}

.map.visible {
    opacity: 1;
}

.steps-container {
    flex: 0 0 27%;
    min-width: 0;
    z-index: 10;
    /* background-color: rgb(251, 248, 245); */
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
    font-size: larger;
    color: black;
    text-align: left;
    transition: background 500ms ease;
    font-family: "franklin-gothic-urw", "Inter";
}

.step.active .step-text {
    color: black;
}
/* Mobile */
@media (max-width: 700px) {
    .scrolly-container {
        display: block;
    }

    .graphic-container {
        width: 100%;
        position: sticky;
        top: 0;
        z-index: 0;
    }

    .label {
        /* width: 100%; */
        display: flex;
        flex-direction: column;
        justify-content: center;
        margin: auto;
        text-align: center
    }

    .steps-container {
        position: relative;
        z-index: 10;
        width: 100%;
        margin-top: -100vh;
        pointer-events: none;
    }

    .step {
        justify-content: center;
        align-items: flex-end;
        padding: 2rem 1rem;
        pointer-events: none;
    }

    .step-text {
        pointer-events: auto;
        width: 100%;
        padding: .35rem;
        background: rgba(255, 255, 255, 0.72);
        border: 1px solid black;
        text-align: center;
    
    }

    .map {
        object-fit: contain;
    }
}

</style>