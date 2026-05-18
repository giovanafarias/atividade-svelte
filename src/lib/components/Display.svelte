<script lang="ts">
  export let value: string;
</script>

<div class="border-2 border-green-600 p-3 text-left text-2xl font-semibold text-yellow-600 rounded mb-4">
  {value || '0'}
</div>