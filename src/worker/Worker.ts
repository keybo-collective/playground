import { kleLayoutToVIALayout, type KLELayout } from '../util/via/kle-parser';

export async function doTheWork(): Promise<string> {
  const response = await fetch('/registry/via/42494E41.json');
  const definition = await response.json();
  const layout = kleLayoutToVIALayout(definition.layouts.keymap as KLELayout);
  return JSON.stringify(layout, null, 2);
}
