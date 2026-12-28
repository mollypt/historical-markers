
<script>
    import Points from "./PointScroll.svelte"
    import SmallMultiple from "./SmallMultiple.svelte"
    import DecadeScroll from "./DecadeScroll.svelte"
    import Bars from "./Bars.svelte"
    import Paragraphs from "./paragraphs.svelte"
    import { asset } from '$app/paths';
    let value = $state(0);


</script>
<p class="intro-note">This is a custom-coded interactive based on a story I pitched and wrote for <a href="https://www.midstory.org/" target="_blank">Midstory</a> in 2025. Read the original <a href="https://www.midstory.org/what-can-we-learn-from-200000-u-s-historical-markers/" target="_blank">here</a>.</p>
<div class="title-map-container">
    <img src={asset('images/all-markers-dots.png')} alt="every marker in the contiguous us">
</div>
<h1>What can we learn from 200,000 historical markers?</h1>
<br>
<Paragraphs section={"intro"}></Paragraphs>

<Points></Points>
<Paragraphs section={"intro2"}></Paragraphs>
<br>
<div class="bars-container">
    <Bars></Bars>
</div>
<br>
<br>
<Paragraphs section={"dates-intro"}></Paragraphs>


<div class="section-container">
    <DecadeScroll></DecadeScroll>
    
</div>

<div class="text">
  <p>Each historical topic has its own temporal curve. Some are compressed to a few years (spikes), while others' relevance grows and wanes over decades or centuries.</p>
  <p>*Note that the y-axes vary, as they are scaled based on the category's maximum value.</p>

<br>
<div class="explore">Explore</div>
<br>
</div>

<SmallMultiple></SmallMultiple>

<style>
    :global(body) {
        overflow-x: hidden;
        margin: 0;
        font-family: "franklin-gothic-urw", "Inter";
    }

    .section-container {
        display: flex;
        align-items: flex-start;
        width: 100%;
        margin-top: 1em;
        text-align: center;
    }

    .title-map-container {
        width: 50svw;
        margin: auto;
        object-fit: contain;
        height: auto;
    }

    .title-map-container img {
        display: block;
        width: 100%;
        height: auto;
    }

    h1 {
        margin: auto;
        text-align: center;
        font-size: xx-large;
        width: 40svw;
        line-height: normal;
    }
    
    .intro-note {
        width: 40svw;
        margin: auto;
        text-align: center;
        margin-top: 10px;
        color: gray;
        font-style: italic
    }
    .bars-container {
        width: 45svw;
        margin: auto;
    }
    .text {
      width: 50%;
      margin: auto;
      text-align: left;
      margin-top: none;
    }

    .title {
      font-size: 1.4rem ;
      font-family: "franklin-gothic-urw", "Inter";
      font-weight: 500;
      padding: 1%;
    }

    .explore {
      font-weight: 600;
      font-family: "franklin-gothic-urw", "Inter";
      text-align: center;

    }
    @media screen and (max-width: 700px) {
        .section-container {
            flex-direction: column-reverse;
        }

        .intro-note {
            width: 90svw;
        }

        h1,
        .title-map-container {
            width: 90svw;
        }
        .bars-container {
            width: 75svw;
        }

    }

</style>
```