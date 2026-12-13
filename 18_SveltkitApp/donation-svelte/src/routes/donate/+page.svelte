<script lang="ts">
  import { subTitle, donationList } from "#lib/runes.svelte.js";
  import DonateForm from "./DonateForm.svelte";
  import Card from "#lib/ui/Card.svelte";
  subTitle.text = "Make a Donation";
</script>

<Card title="Donations">
  <DonateForm donations={donationList.items}/>
</Card>
