<script lang="ts">
  import { goto } from "$app/navigation";
  import { loggedInUser } from "#lib/runes.svelte.js";
  import UserCredentials from "#lib/ui/UserCredentials.svelte";
  import CommonForm from "#lib/ui/CommonForm.svelte";

  let email = $state("");
  let password = $state("");
  let message = $state("");

  // eslint-disable-next-line @typescript-eslint/require-await
  async function login() {
    const success = true;
    if (success) {
      loggedInUser.email = email;
      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      goto("/donate");
    } else if (email === "" || password === "") {
      message = "Please enter an email address and password";
    } else {
      message = "Invalid Credentials";
    }
  }
</script>

<CommonForm {message}>
  <UserCredentials bind:email bind:password />
  <button onclick={() => login()} class="button is-success is-fullwidth">Log In</button>
</CommonForm>
