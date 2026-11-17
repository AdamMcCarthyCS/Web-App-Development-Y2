<script>
  let count = $state(0);

  function increment() {
    count += 1; 
  }
</script>

<button onclick={increment}>
  Clicked {count}
  {count === 1 ? 'time' : 'times'}
</button>

{#if count > 10}
  <p>{count} is greater than 10</p>
{:else if count <= 5}
  <p>{count} is less than or equal to 5</p>
{:else}
  <p>{count} is between 6 and 10</p>
{/if}