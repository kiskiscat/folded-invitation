// @vitest-environment jsdom
import { render, fireEvent, screen } from '@testing-library/vue';
import App from '../src/App.vue';
import { it, expect } from 'vitest';
it('responds to the primary control', async () => {
  render(App);
  await fireEvent.click(screen.getByText('Unfold next panel'));
  expect(screen.getByText('1 of 3 open')).toBeTruthy();
});
