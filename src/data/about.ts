export interface AboutConfig {
  /** Short statement shown in the "about" section on the home page. */
  homeStatement: string;
  /** Meta description for /about. */
  description: string;
  /** Highlighted current work shown in the "now" section on /about. */
  now: string;
  /** Biographical paragraphs rendered under "before" on /about. */
  before: readonly string[];
  /** Optional colophon note rendered at the bottom of /about. */
  colophon?: string;
}

export const ABOUT: AboutConfig = {
  homeStatement:
    'I am a third-year engineering student at ESI Algiers learning binary exploitation and reverse engineering—solving crackmes, studying low-level internals, and recently tackling Hack The Box pwn and rev challenges.',
  description: 'About Marwan: ESI Algiers, Hack The Box practice, pwn and rev learning notes, and links.',
  now: 'Currently in my third year at ESI Algiers while working through Hack The Box pwn and reversing challenges—digging into glibc heap mechanics, custom bytecode VMs, and binary mitigations.',
  before: [
    'My practice centers on static and dynamic binary analysis: reading disassembly and control flow in IDA Pro and Binary Ninja, tracing runtime state in GDB, and scripting checks with pwntools and Z3.',
    'Before jumping into Hack The Box challenges, I spent time building fundamentals across pwn and rev concepts—from ELF linking and stack frames to crackmes and obfuscated binaries.'
  ]
};
