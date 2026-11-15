
<!--Declare a name variable-->
<script lang="js">



  // @ts-nocheck
  import Other from './Other.svelte';

  let name = 'Svelte';
  let src = 'src/lib/assets/favicon.svg'
  let string = 'this string contains some <strong>HTML!!!</strong>';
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
<Other/>
<img src="{src}" alt="">
<p>{@html string}</p>
