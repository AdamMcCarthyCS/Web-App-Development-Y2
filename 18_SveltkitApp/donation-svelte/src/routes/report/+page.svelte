<script lang="ts">
  import { loggedInUser, subTitle, donationList } from "#lib/runes.svelte.js";
  import Card from "#lib/ui/Card.svelte";
  import DonationList from "#lib/ui/DonationList.svelte";
  import { goto } from  "$app/navigation";
  import { onMount } from "svelte";

  onMount(() => {
    if (loggedInUser.email === "") {
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    goto("/")
    }
  })
  

  subTitle.text = "Donations to Date";
</script>

<Card title="Please Donate">
  <DonationList donations={donationList.items}/>
</Card>
