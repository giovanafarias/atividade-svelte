<script lang="ts">
  import Display from './lib/components/Display.svelte';
  import Keyboard from './lib/components/Keyboard.svelte';
  import { pressKey } from './lib/states/calculator.svelte';
  import type { CalculatorState } from './lib/models/calculator.model';

  let state: CalculatorState = {
    display: ''
  };

  function handle(event: CustomEvent<string>) {
    state = pressKey(state, event.detail);
  }
</script>

<div class="min-h-screen bg-gray-200 flex flex-col items-center pt-10">

  <h1 class="text-2xl font-bold mb-6">
    CALCULADORA - OPERAÇÕES BÁSICAS
  </h1>

  <div class="bg-white p-6 rounded shadow-md w-80">
    <Display value={state.display} />
    <Keyboard on:keyPressed={handle} />
  </div>

</div>