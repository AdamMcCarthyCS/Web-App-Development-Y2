<script>
// @ts-nocheck

  const colours = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet'];
  let selected = $state(colours[0]);
</script>

<h1 style="color: {selected}">Pick a colour</h1>

<div>
  {#each colours as colour }
  <button 
  style="background: {colour}" 
  aria-label="{colour}"
  aria-current={selected === {colour}}
  onclick={() => selected = colour}>
    {colour}
</button>
  {/each}
</div>

