<!--Declare a name variable-->
<script lang="js">
  let name = 'Svelte';
  let src = 'src/lib/assets/favicon.svg'
</script>

<h1>
  Hello {name.toUpperCase()}!
</h1>
<img src="{src}" alt="">