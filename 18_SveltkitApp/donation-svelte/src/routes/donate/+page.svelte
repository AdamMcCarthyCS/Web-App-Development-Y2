<script lang="ts">
  import { loggedInUser, subTitle, donationList } from "#lib/runes.svelte.js";
  import DonateForm from "./DonateForm.svelte";
  import Card from "#lib/ui/Card.svelte";
  import { goto } from "$app/navigation";
  import { onMount } from "svelte"
  
  onMount(() => {
    if (loggedInUser.email === "") {
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    goto("/")
    }
  })
  subTitle.text = "Make a Donation";
</script>

<Card title="Donations">
  <DonateForm donations={donationList.items}/>
</Card>
