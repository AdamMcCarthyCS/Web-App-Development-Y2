<script lang="ts">
  import { goto } from "$app/navigation";
  import { loggedInUser } from "#lib/runes.svelte.js";

  loggedInUser.email = "";
  // eslint-disable-next-line @typescript-eslint/no-floating-promises
  goto("/");
</script>
