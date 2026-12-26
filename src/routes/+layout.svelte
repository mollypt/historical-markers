<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import 'd3-transition';


	let { children }: LayoutProps = $props();
</script>

{@render children()}
<svelte:head>
	<!-- <link rel="icon" href={favicon} /> -->
</svelte:head>


