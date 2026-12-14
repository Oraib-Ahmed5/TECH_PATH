import { part1Specializations } from './part1';
import { part2Specializations } from './part2';
import { part3Specializations } from './part3';
import type { Specialization } from '../../types/techpath';

export const specializations: Specialization[] = [
  ...part1Specializations,
  ...part2Specializations,
  ...part3Specializations,
];

export function getSpecializationBySlug(slug: string): Specialization | undefined {
  return specializations.find((s) => s.slug === slug);
}
