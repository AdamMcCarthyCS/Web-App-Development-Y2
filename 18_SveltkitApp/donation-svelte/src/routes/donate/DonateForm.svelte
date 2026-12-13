<script lang="ts">
  import Coordinates from "#lib/ui/Coordinates.svelte";
  import { loggedInUser, donationList } from "#lib/runes.svelte.js"
  const candidateList = [
    {
      firstName: "Lisa",
      lastName: "Simpson",
      office: "President"
    },
    {
      firstName: "Maggie",
      lastName: "Simpson",
      office: "President"
    },
    {
      firstName: "Ned",
      lastName: "Flanders",
      office: "President"
    }
  ];

  let amount = $state(0);
  let selectedCandidate = $state("Simpson, Lisa");
  let paymentMethods = ["paypal", "direct"];
  let selectedMethod = $state("paypal");
  let lat = $state(52.654144);
  let lng = $state(-7.244788);

  // eslint-disable-next-line @typescript-eslint/require-await
  async function donate() {
    const [lastName, firstName] = selectedCandidate.split(", ");

    console.log(`Just donated: ${amount} to ${lastName}, ${firstName} selected via ${selectedMethod} payment`);
    console.log(`lat: ${lat}, lng: ${lng}`);

    donationList.items.push({
      amount,
      candidate: {firstName, lastName},
      method: selectedMethod,
      donor: loggedInUser.email,
    })
  }
</script>

<div>
  <div class="field">
    <label class="label" for="amount">Enter Amount:</label>
    <input bind:value={amount} class="input" id="amount" name="amount" type="number" />
  </div>
  <div class="field">
    <div class="control">
      <p class="label">Select Payment Method:</p>
      {#each paymentMethods as method (method)}
        <input bind:group={selectedMethod} class="radio" type="radio" value={method} /> {method}
      {/each}
    </div>
  </div>
  <div class="field">
    <label class="label" for="candidate">Select Candidate:</label>
    <div class="select">
      <select id="candidate" bind:value={selectedCandidate}>
        {#each candidateList as candidate (`${candidate.lastName}, ${candidate.firstName}`)}
          <option>{candidate.lastName}, {candidate.firstName}</option>
        {/each}
      </select>
    </div>
  </div>
  <Coordinates bind:lat bind:lng />
  <div class="field">
    <div class="control">
      <button onclick={() => donate()} class="button is-success is-fullwidth">Donate</button>
    </div>
  </div>
</div>
