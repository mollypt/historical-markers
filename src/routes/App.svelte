
<script>
    import Scrolly from "./Scrolly.svelte";
    import Points from "./PointScroll.svelte"
    import SmallMultiple from "./SmallMultiple.svelte"
    import DecadeScroll from "./DecadeScroll.svelte"

    let value = $state(0);


</script>

<!-- <Cities></Cities> -->
 <!-- <div class="title">Contours</div> -->
 <div class="text">
  <p>The Historical Marker Database contains more than 200,000 U.S. historical markers, offering insight about how cities and towns choose to commemorate their past.
     I was curious, what are the most salient years in U.S. history? 
  </p>
 </div>

<div class="section-container">
    <DecadeScroll></DecadeScroll>
    
</div>

<div class="text">
  <p>Each historical topic has its own temporal curve. Some are compressed to a few years (spikes), while others' relevance grows and wanes over decades or centuries.</p>
  <p>The y-value is the percent of markers mentioning a year in a given deade. Please note that the y-axes are not uniformly scaled.</p>

<br>
<div class="explore">Explore</div>
<br>
</div>

<SmallMultiple></SmallMultiple>

<style>
    :global(body) {
        overflow-x: hidden;
        margin: 0;
    }

    .section-container {
        display: flex;
        align-items: flex-start;
        width: 100%;
        margin-top: 1em;
        text-align: center;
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
    @media screen and (max-width: 768px) {
        .section-container {
            flex-direction: column-reverse;
        }

        .steps-container {
            flex: none;
            width: 100%;
        }

        .sticky {
            position: sticky;
            top: 0;
            flex: none;
            width: 95%;
            height: 60vh;
            margin: auto;
        }

        .step {
            min-height: 60vh;
        }
    }
</style>
```