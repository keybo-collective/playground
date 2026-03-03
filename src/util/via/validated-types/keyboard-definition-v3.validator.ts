// Stub validator — replaces the auto-generated typescript-json-validator output.
// Runtime validation is skipped; the function returns the input cast to the expected type.
import {KeyboardDefinitionV3} from '../types.v3';

export type ValidateFunction<T> = (value: unknown) => T;

export function isKeyboardDefinitionV3(value: unknown): value is KeyboardDefinitionV3 {
  const v = value as KeyboardDefinitionV3;
  return (
    typeof v === 'object' &&
    v !== null &&
    typeof v.vendorId === 'string' &&
    typeof v.productId === 'string' &&
    typeof v.matrix === 'object'
  );
}

export default function validateKeyboardDefinitionV3(value: unknown): KeyboardDefinitionV3 {
  return value as KeyboardDefinitionV3;
}
