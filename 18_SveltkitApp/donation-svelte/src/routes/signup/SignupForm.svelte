<script lang="ts">
  import { goto } from "$app/navigation";
  import UserCredentials from "#lib/ui/UserCredentials.svelte";
  import UserDetails from "#lib/ui/UserDetails.svelte";
  import CommonForm from "#lib/ui/CommonForm.svelte";

  let firstName = $state("");
  let lastName = $state("");
  let email = $state("");
  let password = $state("");
  let message = $state("");

  // eslint-disable-next-line @typescript-eslint/require-await
  async function signup() {
    const success = false;
    if (success) {
      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      goto("/donate");
    } else if (firstName === "" || lastName === "" || email === "" || password === "") {
      message = "Please enter a first name, last name, email, and password";
    } else {
      message = "Error Trying to sign up";
    }
  }
</script>

<CommonForm {message}>
  <UserDetails bind:firstName bind:lastName />
  <UserCredentials bind:email bind:password />
  <button onclick={() => signup()} class="button is-success is-fullwidth">Sign Up</button>
  <p class="has-text-centered">
    Already have an account? <a href="/login" data-cy="login-redirect">Login Here</a>
  </p>
</CommonForm>
