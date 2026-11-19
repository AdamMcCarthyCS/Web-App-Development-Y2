<script>
    import { onMount } from 'svelte';
    import BigRedButton from './BigRedButton.svelte';
    import horn from './horn.mp3';

    // @ts-ignore
    let audio;

    onMount(() => {
        audio = new Audio(horn);
    });

    function honk() {
        // @ts-ignore
        audio.load();
        // @ts-ignore
        audio.play();
    }
</script>

<BigRedButton onclick={honk} />