
<script>
    import * as d3 from 'd3'
    import decadePcts from "../data/decade_percentages.json"
    import decadeCts from "../data/decade_counts.json"
    import { csvParse } from 'd3-dsv';
    import categoryTotalsCSV from '../data/category-totals.csv?raw';

    let width = $state(500)
    let height = $state(400)

    let xAxis = $state()
    let yAxis = $state()
    let clipRect = $state()

    let { category, animate = false, hoveredIndex = null, onHover, secondCategory = null, annotations = [], hideTitle=false } = $props()
    let categoryTotals = csvParse(categoryTotalsCSV);
    $inspect(categoryTotals,category)
    // Unique clip path ID for each chart instance
    let clipId = `line-clip-${Math.random().toString(36).slice(2)}`

    let isMobile = $derived(width < 600);

    // Wrap annotation text into lines
    function wrapText(text, maxLength = 16) {
        const words = String(text ?? "").split(/\s+/)
        const lines = []
        let currentLine = ""
        for (const word of words) {
            const testLine = currentLine ? `${currentLine} ${word}` : word
            if (testLine.length > maxLength && currentLine) {
                lines.push(currentLine)
                currentLine = word
            } else {
                currentLine = testLine
            }
        }
        if (currentLine) lines.push(currentLine)
        return lines
    }

    // First line data
    let processedData = $derived.by(() => {
        if (!category || !decadePcts[category]) return []

        return Object.entries(decadePcts[category])
            .map(([year, value]) => ({ year: Number(year), value: Number(value) }))
            .sort((a, b) => a.year - b.year)
    })

    // Second line data
    let processedData2 = $derived.by(() => {
        if (!secondCategory || !decadePcts[secondCategory]) return []

        return Object.entries(decadePcts[secondCategory])
            .map(([year, value]) => ({ year: Number(year), value: Number(value) }))
            .sort((a, b) => a.year - b.year)
    })

    // y-max based on all datasets
    const yMax = $derived(
        Math.max(10, Math.ceil((d3.max([...processedData, ...processedData2], d => d.value) ?? 0) / 10) * 10)
    )

    // Total markers for each category
    let totalMarkers = $derived(
        category === "Total"
            ? 196824 // counting logic doesn't work across categories
            : categoryTotals.find(c => c.category === category)?.count ?? 0
    );
    $inspect("total markers:", totalMarkers)
    const totalMarkers2 = $derived(
        secondCategory ? 
        categoryTotals.filter(c=>c.category===secondCategory)[0].count : 0
    )

    const margins = { x: 40, y: 40 }

    // Scales
    const xScale = $derived(
        d3.scaleLinear().domain([1700, 2020]).range([margins.x, width - margins.x])
    )

    const yScale = $derived(
        d3.scaleLinear().domain([yMax, 0]).range([margins.y * 1.5, height - margins.y])
    )

    // hover rect
    const overlayWidth = $derived(
        processedData.length ? (width - 2 * margins.x) / processedData.length : 0
    )

    // Render axes
    $effect(() => {
        if (!xAxis || !yAxis) return

        const xAxisFormat = d3.axisBottom(xScale)
            .tickValues([1700, 1800, 1900, 2000])
            .tickSize(2)
            .tickFormat(d3.format("d"))

        d3.select(xAxis).call(xAxisFormat)
            .selectAll("text")
            .attr("transform", "rotate(-35)")
            .style("text-anchor", "end")

        const yAxisFormat = d3.axisLeft(yScale)
            .tickValues([yMax])
            .tickFormat(d => `${d}%`)
            .tickSize(0)

        d3.select(yAxis).call(yAxisFormat)
    })

    // Line generator
    const pathGenerator = d3.line()
        .x(d => xScale(d.year))
        .y(d => yScale(d.value))
        .curve(d3.curveMonotoneX)

    const pathData = $derived(pathGenerator(processedData))
    const pathData2 = $derived(processedData2.length ? pathGenerator(processedData2) : null)

    // Hovered point on first line
    const hoveredDataPoint = $derived(
        hoveredIndex !== null && hoveredIndex !== undefined
            ? (processedData[hoveredIndex] ?? null) : null
    )

    const hoveredDataPointX = $derived(hoveredDataPoint ? xScale(hoveredDataPoint.year) : null)
    const hoveredDataPointY = $derived(hoveredDataPoint ? yScale(hoveredDataPoint.value) : null)

    // Animate both lines using same clip path
    $effect(() => {
        if (!clipRect) return

        const rect = d3.select(clipRect)
        const fullWidth = width - margins.x * 2

        if (animate) {
            rect.attr("width", 0)
                .transition()
                .duration(1000)
                .ease(d3.easeCubicInOut)
                .attr("width", fullWidth)
        } else {
            rect.attr("width", fullWidth)
        }
    })

    // Position annotations
    let positionedAnnotations = $derived.by(() => {
        if (!Array.isArray(annotations)) return []

        return annotations.flatMap(item => {
            const targetCategory = item.category ?? category
            const data = targetCategory === secondCategory ? processedData2
            : targetCategory === category ? processedData : []
            // const data = targetCategory === secondCategory ? processedData2
            //     : targetCategory === category ? processedData
            //     : []

            const point = data.find(d => d.year === Number(item.year))
            if (!point) return []

            const x = xScale(point.year)
            const y = yScale(point.value)
            const mobileDy = isMobile ? (item.mobileDy ?? 0) : 0;

            const lines = wrapText(item.note, 16) // thres for wrapping  line
            const lineHeight = isMobile ? 14 : 18
            const labelBottom = y - 30
            const labelY = labelBottom - (lines.length - 1) * lineHeight - 4 - mobileDy

            return [{...item, x, y, lines, labelY, labelBottom, backgroundY: labelY - 16, backgroundHeight: (lines.length - 1) * lineHeight + 24
            }]
        })
    })
</script>

<div class="svg-container" bind:clientWidth={width} bind:clientHeight={height}>
    <svg {width} {height}>
        <defs>
            <clipPath id={clipId}>
                <rect bind:this={clipRect} x={margins.x} y={0} width={animate ? 0 : width - margins.x * 2} height={height}/>
            </clipPath>
        </defs>

        <!-- Title -->
        <!-- Desktop -->
        <text x={width / 2} y={margins.y * .5} text-anchor="middle" class="chart-title desktop-title"
            class:hidden={hideTitle}
        >
            {category}
            <tspan class="category-count">
                {Number(totalMarkers).toLocaleString()} markers
            </tspan>
            {#if secondCategory}
                <tspan class="second-category-title"> · {secondCategory}</tspan>
                <tspan class="category-count">
                    {Number(totalMarkers2).toLocaleString()} markers
                </tspan>
            {/if}
        </text>

        <!-- Mobile title -->
        {#if secondCategory}
            <g class="mobile-title" class:hidden={hideTitle}>
                <text x={width / 2} y="20" text-anchor="middle" class="chart-title">
                    {category}
                    <tspan class="category-count">
                        {Number(totalMarkers).toLocaleString()} markers
                    </tspan>
                </text>
                <text x={width / 2} y="40" text-anchor="middle" class="chart-title">
                    <tspan class="second-category-title">{secondCategory}</tspan>
                    <tspan class="category-count">
                        {Number(totalMarkers2).toLocaleString()} markers
                    </tspan>
                </text>
            </g>
        {/if}

        <g class="x-axis" bind:this={xAxis} transform="translate(0, {height - margins.y})"></g>
        <g class="y-axis" bind:this={yAxis} transform="translate({margins.x}, 0)"></g>

        <!-- Horizontal grid lines -->
        <line x1={margins.x} x2={width - margins.x} y1={yScale(yMax)} y2={yScale(yMax)} stroke="#a7a7a7" stroke-dasharray="4 4" opacity=".35" stroke-width="2"/>
        <line x1={margins.x} x2={width - margins.x} y1={yScale(yMax / 2)} y2={yScale(yMax / 2)} stroke="#a7a7a7" stroke-dasharray="4 4" opacity=".25" stroke-width="2"/>

        <!-- Annotations -->
        {#each positionedAnnotations as item}
            <g class="annotation">
                <line x1={item.x} x2={item.x} y1={item.y} y2={item.labelBottom} class="annotation-line"
                />
        
                <rect
                    x={item.x - 50}
                    y={item.backgroundY}
                    width="100"
                    height={item.backgroundHeight}
                    fill="white"
                />
        
                <circle cx={item.x} cy={item.y} r="3.75" class="annotation-point"/>
        
                <text x={item.x} y={item.labelY} text-anchor="middle" class="annotation-text">
                    {#each item.lines as line, j}
                        <tspan x={item.x} dy={j === 0 ? 0 : "1.2em"}>{line}</tspan>
                    {/each}
                </text>
            </g>
        {/each}

        <!-- Second line -->
        {#if secondCategory}
            <path class="data-line" class:off={hoveredIndex !== null} d={pathData} fill="none" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
            <path class="data-line second-line" d={pathData2} fill="none" clip-path="url(#{clipId})" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
        {:else} <!-- First line only -->
            <path class="data-line" class:off={hoveredIndex !== null} d={pathData} fill="none" clip-path="url(#{clipId})" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
        {/if}

        <!-- Hovered point (first line only) -->
        {#if hoveredDataPoint}
            <circle cx={hoveredDataPointX} cy={hoveredDataPointY} r="3.5" fill="#e9661a" stroke="white" stroke-width="1"/>
        {/if}

        <!-- Hover readouts -->
        {#each processedData as datapoint, i}
            <text x={xScale(datapoint.year)} y={margins.y} text-anchor="middle" class="hover-readout" class:visible={hoveredIndex === i} opacity="0">
                <tspan class="year" x={xScale(datapoint.year)} dy="0">{datapoint.year}</tspan>
                <tspan class="value" x={xScale(datapoint.year)} dy="1.2em">{Number(datapoint.value).toFixed(1)}%</tspan>
            </text>

            <rect
                x={xScale(datapoint.year) - overlayWidth / 2}
                y={margins.y + 20}
                width={overlayWidth}
                height={height - 2 * margins.y - 20}
                role="button"
                tabindex="0"
                aria-label={`Show data for ${datapoint.year}`}
                fill="lightgray"
                stroke-width="0"
                opacity="0"
                class:visible={hoveredIndex === i}
                onmouseenter={() => onHover?.(i)}
                onmouseleave={() => onHover?.(null)}
            />
        {/each}
    </svg>
</div>

<style>
    .svg-container {
        height: 100%;
        width: 100%;
    }

    .chart-title {
        font-family: "franklin-gothic-urw", "Inter";
        font-size: 16px;
        font-weight: 500;
        fill: rgb(0, 0, 0);
    }

    .chart-title.hidden {
        opacity: 0;
    }

    :global(.category-count) {
        fill: #a7a7a7;
        font-weight: 400;
    }

    :global(.second-category-title) {
        fill: #ff7cd1;
    }

    :global(.hover-readout tspan) {
        font-size: 12px;
        font-weight: 400;
        color: rgb(92, 92, 92);
    }

    .hover-readout {
        opacity: 0;
    }

    .hover-readout.visible {
        opacity: 1;
        paint-order: stroke;
        stroke: white;
        stroke-width: 6px;
        stroke-linejoin: round;
    }

    :global(rect.visible) {
        opacity: .2;
    }

    :global(text) {
        font-family: "franklin-gothic-urw", "Inter";
    }

    :global(.data-line) {
        stroke: #e9661a;
    }

    :global(.data-line.off) {
        opacity: .1;
    }

    :global(.data-line.second-line) {
        stroke: #ff7cd1;
        opacity: 1;
    }

    :global(.x-axis text),
    :global(.y-axis text) {
        font-family: "franklin-gothic-urw", "Inter";
        font-size: 12px;
        font-weight: 500;
        fill: rgba(0, 0, 0, 0.302);
    }

    :global(.x-axis line),
    :global(.y-axis line),
    :global(.x-axis path),
    :global(.y-axis path) {
        stroke: #0000001d;
        stroke-width: 2px;
    }

    :global(.y-axis line),
    :global(.y-axis path) {
        opacity: 0;
    }

    .annotation-text {
        font-size: 15px;
        fill: black;
        font-weight: 400;
    }
    .annotation-text,
    .annotation-line,
    .annotation-point {
        opacity: 0;
        animation: fade-in 250ms ease forwards;
        animation-delay: 300ms;
    }

    @keyframes fade-in {
        to {
            opacity: 1;
        }
    }

    .annotation-point {
        fill: white;
        stroke: white;
        stroke-width: 1px;
    }

    .annotation-line {
        stroke: black;
        stroke-width: 1;
    }

    .mobile-title {
        display: none;
}

    @media (max-width: 600px) {
        .desktop-title {
            display: none;
        }

        .mobile-title {
            display: block;
        }

        .annotation-text {
            font-size: 12px;
        }

    }
</style>
