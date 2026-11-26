// Entry program (Node 22, standard library only): writes the entry text to
// /output/entry.txt. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = "The baby monitor crackled and my daughter whispered, 'Mummy, the man in my room says he can see you too.'";

writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.txt'), ENTRY, 'utf8');
