/** A month written YYYY-MM, zero-padded so months sort and compare as strings. */
export type Month = `${number}-${0 | 1}${number}`;

export interface TraceRole {
  name: string;
  start: Month;
  /** Left out while the role is current. */
  end?: Month;
}

export interface TraceGroup {
  id: string;
  name: string;
  place: string;
  kind: 'study' | 'practice';
  systems: string;
  context: string;
  /** Most recent first: the first role bounds the end of the group and the last its start. */
  roles: TraceRole[];
}

/** Education, Hack The Box practice, and pwn/rev learning trace, most recent first. */
export const TRACE: TraceGroup[] = [
  {
    id: 'esi-algiers',
    name: 'esi algiers',
    place: 'algiers',
    kind: 'study',
    systems: 'c · assembly · operating systems · computer architecture',
    context:
      'Engineering curriculum at École nationale Supérieure d’Informatique (ESI Algiers), currently in the third year—building foundations in operating systems, memory layout, and low-level systems.',
    roles: [
      { name: 'student', start: '2024-09'}
    ]
  },
  {
    id: 'hack-the-box',
    name: 'hack the box',
    place: 'online',
    kind: 'practice',
    systems: 'x86_64 · glibc · gdb · binary ninja · pwntools',
    context:
      'Recently working through Hack The Box pwn and reversing challenges—practicing binary triage, heap and stack bug analysis, and stripped ELF inspection.',
    roles: [{ name: 'pwn & rev challenges', start: '2026-06' }]
  },
  {
    id: 'pwn-rev-foundations',
    name: 'pwn & rev foundations',
    place: 'self-directed',
    kind: 'study',
    systems: 'elf · dwarf · crackmes · ida pro · z3 · qemu',
    context:
      'Learning core binary exploitation and reverse engineering concepts—studying ELF internals, mitigations, allocator behavior, and obfuscation patterns while solving crackmes.',
    roles: [
      { name: 'crackmes & deobfuscation', start: '2024-01', end: '2026-06' },
      { name: 'pwn & rev concepts · elf internals', start: '2022-06', end: '2024-01' }
    ]
  }
];
