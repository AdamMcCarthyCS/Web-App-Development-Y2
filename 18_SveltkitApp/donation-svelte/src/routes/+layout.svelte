<script lang="ts">
  let { children } = $props();
</script>

<div class="container">
  <!-- eslint-disable-next-line @typescript-eslint/no-unsafe-call -->
  {@render children()}
</div>
