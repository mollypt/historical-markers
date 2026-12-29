
<script>
    import Line from "./Line.svelte";
    import Scrolly from "./Scrolly.svelte";
    import story from "../data/story.json"
    let value = $state(0);

    // process script 
    let script = $derived(Object.values(story.years))
    let stepCategory = $derived(script.map(entry=>entry.category))
    let stepText = $derived(script.map(entry=>entry.text))
    let annotations =  $derived(script.map(entry=>entry?.annotations ?? []))
    let secondaryCategory = $derived(script.map(entry=>entry?.secondaryCategory ?? null))
    let animateStep = $derived(script.map(entry=>entry?.animate ?? false))

    // make sure step index is valid
    let currentIndex = $derived(
        Number.isInteger(value) && value >= 0 && value < stepCategory.length
            ? value : null
    );

    let currentStep = $derived(currentIndex !== null ? stepCategory[currentIndex] : null);

    // hide title for first African Americans step
    let hideTitle = $derived(currentIndex==4)
</script>
<div class="scrolly-container">

    <div class="steps-container">
        <Scrolly bind:value>
            {#each stepText as text, i}
                <div class={{ step: true, active: value === i }}>
                    <div class="step-text">
                        <p>{@html stepText[i]}</p>
                    </div>
                </div>
            {/each}
        </Scrolly>
    </div>

    <div class="sticky">
        <div class="scroll-line-chart">
            {#if stepCategory[currentIndex]}
                {#key currentIndex}
                    <Line
                        category={stepCategory[currentIndex]}
                        secondCategory={secondaryCategory[currentIndex]?? null}
                        annotations={annotations[currentIndex]}
                        animate={animateStep[currentIndex]}
                        hoveredIndex={null}
                        hideTitle={hideTitle}
                    />
                {/key}
            {/if}
        </div>
    </div>
</div>
<style>
.scrolly-container {
    display: flex;
    position: relative;
    width: 100%;
    align-items: stretch;
}

.steps-container {
    flex: 0 0 25%;
    min-width: 0;
    z-index: 10;
}

.step {
    min-height: 80vh;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
}

.step-text {
    width: 100%;
    margin: auto;
    padding: 0.5rem 1.25rem;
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

.step:last-child {
    min-height: 150vh;
}

.sticky {
    position: sticky;
    top: 10vh;
    align-self: flex-start;
    flex: 0 0 75%;
    min-width: 0;
    height: 90vh;
}

.scroll-line-chart {
    width: 95%;
    height: 85%;
    margin: auto;
}

/* Mobile */
/* Mobile */
@media (max-width: 700px) {
    .scrolly-container {
        display: grid;
        position: relative;
        width: 100%;
    }

    .steps-container {
        grid-column: 1;
        grid-row: 1;
        position: relative;
        width: 100%;
        z-index: 2;
        opacity: 1;
    }

    .step {
        min-height: 80svh;
        width: 100%;
        opacity: 1;
    }

    .step-text {
        width: 85%;
        padding: 1rem;
        font-size: 1.1rem;
        background: rgba(255, 255, 255, 0.9);
        text-align: left;
        border: 1px solid black;
    }

    .step.active .step-text {
        background: rgba(255, 255, 255, 0.9);
    }

    .step:last-child {
        min-height: 200svh;
    }

    .sticky {
        grid-column: 1;
        grid-row: 1;
        position: sticky;
        top: 0;
        align-self: start;
        height: 80svh;
        width: 100%;
        z-index: 1;
        pointer-events: none;
        background: transparent;
    }

    .scroll-line-chart {
        width: 100%;
        height: 100%;
    }
}

</style>