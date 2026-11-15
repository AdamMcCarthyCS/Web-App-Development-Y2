<!--Declare a name variable-->
<script lang="js">
  let name = 'Svelte';
  let src = 'src/lib/assets/favicon.svg'
</script>

<style>
  h1 {
    color: goldenrod;
    font-family: 'Comic Sans MS', cursive;
    font-size: 2em;
  }
</style>

<h1>
  Hello {name.toUpperCase()}!
</h1>
<img src="{src}" alt="">