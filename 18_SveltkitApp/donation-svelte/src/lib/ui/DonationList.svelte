<script lang="ts">
  let { donations } = $props();
  
  function total() {
    let sum = 0
    for (const donation of donations) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      sum += donation.amount;
    }
    return sum
  }
</script>

<table class="table is-fullwidth">
  <thead>
    <tr>
      <th>Amount</th>
      <th>Method</th>
      <th>Candidate</th>
      <th>Donor</th>
    </tr>
  </thead>
  <tbody>
    {#each donations as donation, i (i)}
      <tr>
        <td>
          {donation.amount}
        </td>
        <td>
          {donation.method}
        </td>
        <td>
          <!--- eslint-disable-next-line @typescript-eslint/no-unsafe-member-access -->
          {donation.candidate.lastName}, {donation.candidate.firstName}
        </td>
        <td>
          {donation.donor}
        </td>
      </tr>
    {/each}
  </tbody>
  <tfoot>
    <tr>
      <th>Total: {total()}</th>
    </tr>
  </tfoot>
</table>
