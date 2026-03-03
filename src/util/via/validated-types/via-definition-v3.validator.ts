// Stub validator — replaces the auto-generated typescript-json-validator output.
// Runtime validation is skipped; the function returns the input cast to the expected type.
import {VIADefinitionV3} from '../types.v3';

export function isVIADefinitionV3(value: unknown): value is VIADefinitionV3 {
  const v = value as VIADefinitionV3;
  return (
    typeof v === 'object' &&
    v !== null &&
    typeof v.vendorProductId === 'number' &&
    typeof v.firmwareVersion === 'number'
  );
}

export default function validateVIADefinitionV3(value: unknown): VIADefinitionV3 {
  return value as VIADefinitionV3;
}
