import type { Plan } from '../lib/plan.ts';
import type { Shed } from '../lib/estimate.ts';

// Example layouts drawn by us for planning. Not built projects.
type Item = { id: string; file: string; name: string; use: string; note: string; plan: Plan; shed: Shed };
const plain = { crane: 'none', roof: 'plain', floor: 'plain' } as const;
export const layouts: Item[] = [
  { id: 'workshop', file: 'small-factory-shed-design-40x80-ft', name: 'Small workshop, 40 x 80 ft', use: 'Light fabrication, packing or a first unit of your own',
    note: 'One straight run from the back door to the front. Keep the office on the side you will not extend.',
    shed: { width: 40, length: 80, height: 18, ...plain },
    plan: { width: 40, length: 80, bay: 20, zones: [
      { x: 0, y: 0, l: 20, w: 40, label: 'Raw|material', kind: 'store' }, { x: 20, y: 0, l: 40, w: 40, label: 'Work area' },
      { x: 60, y: 0, l: 20, w: 24, label: 'Dispatch', kind: 'store' }, { x: 60, y: 24, l: 20, w: 16, label: 'Office', kind: 'office' }] } },
  { id: 'machine-shop', file: 'factory-shed-design-50x100-ft-machine-shop', name: 'Machine shop, 50 x 100 ft', use: 'Machining, moulding or assembly with forklift handling',
    note: 'Machines sit in two rows with a clear path down the middle. Checking sits between the machines and dispatch, so nothing leaves unchecked.',
    shed: { width: 50, length: 100, height: 20, ...plain },
    plan: { width: 50, length: 100, bay: 25, zones: [
      { x: 0, y: 0, l: 25, w: 50, label: 'Raw|material', kind: 'store' }, { x: 25, y: 0, l: 50, w: 20, label: 'Machines' },
      { x: 25, y: 20, l: 50, w: 10, label: 'Forklift path', kind: 'store' }, { x: 25, y: 30, l: 50, w: 20, label: 'Machines' },
      { x: 75, y: 0, l: 25, w: 30, label: 'Check and|dispatch', kind: 'store' }, { x: 75, y: 30, l: 25, w: 20, label: 'Office', kind: 'office' }] } },
  { id: 'crane-bay', file: 'factory-shed-design-60x120-ft-crane', name: 'Crane bay, 60 x 120 ft', use: 'Heavy parts, dies or fabrication with a 5 to 10 tonne crane',
    note: 'The yellow lines are the crane beams. The crane covers the full length, so trucks can load under the hook. The office stays outside the main shed.',
    shed: { width: 60, length: 120, height: 26, crane: '5-10', roof: 'plain', floor: 'plain' },
    plan: { width: 60, length: 120, bay: 24, crane: true, zones: [
      { x: 0, y: 0, l: 30, w: 60, label: 'Unload|and store', kind: 'store' }, { x: 30, y: 0, l: 60, w: 60, label: 'Heavy work|under the crane' },
      { x: 90, y: 0, l: 30, w: 60, label: 'Load and|dispatch', kind: 'store' }] } },
  { id: 'production-store', file: 'factory-shed-design-80x125-ft-production-store', name: 'Production and store, 80 x 125 ft', use: 'Assembly, packaging or food work with stock on site',
    note: 'The store runs along one long wall, so it can grow without moving machines. Put a fire-rated wall there if your fire design asks for one.',
    shed: { width: 80, length: 125, height: 22, ...plain },
    plan: { width: 80, length: 125, bay: 25, zones: [
      { x: 0, y: 0, l: 30, w: 50, label: 'Goods in', kind: 'store' }, { x: 30, y: 0, l: 65, w: 50, label: 'Production' },
      { x: 95, y: 0, l: 30, w: 50, label: 'Dispatch', kind: 'store' }, { x: 0, y: 50, l: 90, w: 30, label: 'Store', kind: 'store' },
      { x: 90, y: 50, l: 35, w: 30, label: 'Office', kind: 'office' }] } },
];
