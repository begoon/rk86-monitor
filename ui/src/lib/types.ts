export type CodeLine = {
  line: number;
  label?: string;
  op?: string;
  arg1?: string;
  arg2?: string;
  data?: string;
  addr?: string;
  bytes?: string;
  chars?: string;
  comment?: string;
};

// asm8080 -l JSON (format version 2) emits each operand as an object,
// db/dw operands as a list of parts, and bytes/chars as per-byte arrays;
// data.ts flattens them back to the strings kept in CodeLine.
export type RawArg = {
  text: string;
  type: 'reg' | 'regpair' | 'imm8' | 'imm16' | 'addr16';
  value?: number;
};

export type RawData = {
  kind: 'db' | 'dw';
  parts: { text: string; bytes: string[]; values: number[]; chars: string[] }[];
};

export type RawCodeLine = Omit<CodeLine, 'arg1' | 'arg2' | 'data' | 'bytes' | 'chars'> & {
  arg1?: RawArg;
  arg2?: RawArg;
  data?: RawData;
  bytes?: string[];
  chars?: string[];
  length?: number;
};

export type RawListing = {
  version: number;
  code: RawCodeLine[];
  symbols: Record<string, string>;
  map: Listing['map'];
};

export type Listing = {
  code: CodeLine[];
  symbols: Record<string, string>;
  map: { sections: { start: string; end: string; size: number }[]; total: number };
};

export type Token =
  | { kind: 'text'; text: string }
  | { kind: 'mnemonic'; text: string }
  | { kind: 'directive'; text: string }
  | { kind: 'reg'; text: string }
  | { kind: 'num'; text: string }
  | { kind: 'str'; text: string }
  | { kind: 'label-ref'; text: string; addr: string }
  | { kind: 'punct'; text: string };
