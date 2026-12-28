<script>
import categoryTotals from '../data/category-totals.csv?raw';
import * as d3 from 'd3'
import { csvParse } from 'd3-dsv';

let width = $state(0)
// let labelWidth = $derived(0.25 * width);
// let barWidth = $derived(width - labelWidth - 10);
let data = csvParse(categoryTotals);

let topCategories = data.sort((a,b)=> Number(b.count) - Number(a.count)).slice(0,12)
let topCount = Number(topCategories[0].count)

let xScale = $derived(d3.scaleLinear().domain([0, topCount]).range([0, width]))


</script>
    <h3>Most common historical marker topics</h3>
    <div class="bars-container">

        {#each topCategories as bar, i}
            <div class="row">
                <div class="label">{bar.category}</div>
                <div class="bar-container" bind:clientWidth={width}>
                    <div class="bar" style:width="{xScale(Number(bar.count))}px"></div>
                    <div class="value">{(Number(bar.count)/1000).toFixed(1)}k</div>
                </div>
            </div>
        {/each}
    </div>

<style>

h3 {
    text-align: center;
    font-family: "franklin-gothic-urw", "Inter";
    font-weight: 500;
    margin-left: auto;
    margin-right: auto;
}

.bars-container {
    width: 100%;
    height: fit-content;
    row-gap: 5px;
    column-gap: 10px;
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr);    
}

.row {
    display: contents;
    align-items: center;
}

.label {
    text-align: right;
    font-size: medium;
    white-space: nowrap;
    font-family: "franklin-gothic-urw", "Inter";
}

.bar-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 6px;
    min-width: 0
}

.bar {
    flex-shrink: 0;
    height: 30px;
    background-color: #84b823;
    border: 1px solid gray;
    /* border: 4px solid #00a6ff; */
    box-sizing: border-box;
}

.value {
    white-space: nowrap;
    text-align: left;
    font-size: small;
    color: gray;
    /* font-weight: 500; */
}

@media screen and (max-width: 700px) {
    .label,
    .value {
        font-size: x-small;
    }

    .bar {
        height: 20px;
    }

    h3 {
        font-size: medium;
    }
}
</style>