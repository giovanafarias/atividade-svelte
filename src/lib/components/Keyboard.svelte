<script lang="ts">
  import { createEventDispatcher } from 'svelte';

  const dispatch = createEventDispatcher();

  const buttons = [
    '1','2','3','+',
    '4','5','6','-',
    '7','8','9','*',
    '=','0','C','/'
  ];

  function press(btn: string) {
    dispatch('keyPressed', btn);
  }
</script>

<div class="grid grid-cols-4 gap-3">
  {#each buttons as btn}
    <button
      class="bg-green-700 text-white text-xl p-4 rounded-xl hover:bg-green-800 transition"
      on:click={() => press(btn)}
    >
      {btn}
    </button>
  {/each}
</div>