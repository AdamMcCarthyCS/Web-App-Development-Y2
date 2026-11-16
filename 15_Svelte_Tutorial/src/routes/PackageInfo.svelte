<script>
  let stuff = $props();
</script>

<p>
  The <code>{stuff.name}</code> package is {stuff.description}. Download version {stuff.version} from 
  <a href="https://www.npmjs.com/package/{stuff.name}">npm</a> and <a href="{stuff.website}">learn more here</a>
</p>