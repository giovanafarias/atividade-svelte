import type { CalculatorState } from '../models/calculator.model';

export function pressKey(
  state: CalculatorState,
  value: string
): CalculatorState {

  if (value === 'C') {
    return { display: '' };
  }

  if (value === '=') {
    try {
      return { display: eval(state.display).toString() };
    } catch {
      return { display: 'Erro' };
    }
  }

  return {
    display: state.display + value
  };
}