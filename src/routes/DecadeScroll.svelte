
<script>
    import Line from "./Line.svelte";
    import Scrolly from "./Scrolly.svelte";

    let value = $state(0);

    // to do: move copy out of file!
    const steps = [
        ["Total"],
        ["Total"],
        ["Settlements & Settlers"],
        ["Settlements & Settlers", "Industry & Commerce"],
        ["African Americans"],
        ["African Americans"],
        ["Native Americans"],
    ];

    const stepText = [
        "This chart shows the percent of all historical markers that reference a year from a given decade.",
        "The 1860s is the most-documented decade on U.S. historical markers. <br><br> Most of these markers are about the Civil War. The years 1861 to 1865 are the top five most-referenced years in American history.",
        "History about settlements and settlers peaks in the 1850s.",
        "Industry and commerce follows, peaking five decades later.",
        "This category peaks in the 1860s, and again in 1960s. Can you guess what it is?",
        "This chart shows the years on historical markers about African Americans, which focus on the Civil War and Emancipation and the Civil Rights Movement.",
        "Markers about Native American most commonly discuss the 1830s. Significantly fewer markers about Native Americans reference the 1900s than the 1800s."
    ];

    const annotations = [
        [], 
        [   { year: 1770, note: "The U.S. Revolutionary War begins in 1775" },
            { year: 1860, note: "The Civil War starts in 1861" },
        ],
        [{ year: 1850, note: "1850s: Gold rush & westward expansion" }],
        [{ year: 1850, note: "1850s: Gold rush & westward expansion" },
        {year: 1900, note: "The second industrial revolution", category: "Industry & Commerce"}
        ],
        null,
        [   { year: 1860, note: "Civil War & Emancipation" },
            { year: 1960, note: "Civil Rights Movement" },
        ],
        [ 
            {year: 1830, note: "1830: Indian Removal Act signed"}
        ],
        null,
        null
    ];

    // Only use valid step indices
    let currentIndex = $derived(
        Number.isInteger(value) && value >= 0 && value < steps.length
            ? value
            : null
    );

    let currentStep = $derived(currentIndex !== null ? steps[currentIndex] : null);

    let currentCategory = $derived(currentStep?.[0] ?? null);
    let currentSecondCategory = $derived(currentStep?.[1] ?? null);

    let animate = $derived.by(() => {
        if (currentIndex === null) return false;
        if (currentIndex === 0) return true;

        return steps[currentIndex].toString() !==
            steps[currentIndex - 1].toString();
    });

    let currentAnnotations = $derived(
        currentIndex !== null ? annotations[currentIndex] ?? [] : []
    );
    let hideTitle = $derived(currentIndex==4)
</script>

<div class="steps-container">
    <Scrolly bind:value>
        {#each steps as text, i}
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
        {#if currentCategory}
            {#key currentIndex}
                <Line
                    category={currentCategory}
                    secondCategory={currentSecondCategory}
                    annotations={currentAnnotations}
                    animate={animate}
                    hoveredIndex={null}
                    hideTitle={hideTitle}
                />
            {/key}
        {/if}
    </div>
</div>

<style>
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

    .spacer {
        height: 40vh;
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
</style>
