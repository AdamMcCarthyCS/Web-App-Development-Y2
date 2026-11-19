<script>
// @ts-nocheck
  import Stepper from './Stepper.svelte'

  let value = $state(0);
</script>

<p>The current value is {value}</p>

<Stepper
  increment={() => value++}
  decrement={() => value--}
/>