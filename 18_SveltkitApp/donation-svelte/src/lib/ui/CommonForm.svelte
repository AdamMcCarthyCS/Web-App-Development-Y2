<script lang="ts">
  import type { Snippet } from "svelte";
  import Message from "#lib/ui/Message.svelte";

  let { message, children }: { message: string; children: Snippet } = $props();
</script>

<div class="box">
  {#if message}
    <Message {message} />
  {/if}

  {@render children()}
</div>
