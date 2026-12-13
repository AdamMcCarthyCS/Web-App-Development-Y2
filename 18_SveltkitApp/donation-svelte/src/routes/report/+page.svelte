<script lang="ts">
  import { subTitle, donationList } from "#lib/runes.svelte.js";
  import Card from "#lib/ui/Card.svelte";
  import DonationList from "#lib/ui/DonationList.svelte";

  subTitle.text = "Donations to Date";
</script>

<Card title="Please Donate">
  <DonationList donations={donationList.items}/>
</Card>
