<script>
   const emojis = {
    apple: '🍎',
    banana: '🍌',
    carrot: '🥕',
    doughnut: '🍩',
    egg: '🥚' 
   } 

   // name is updated whenever prop value changes
   let { name } = $props();

   // however, emoji is fixed upon initialisation
   const emoji = emojis[name]
</script>

<p>{emoji} = {name}</p>