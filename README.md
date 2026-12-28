# Byte Golf: Swap the Case of Every ASCII Letter

A make.fun entry that flips the case of every ASCII letter (`a-z` ⇄ `A-Z`)
in a UTF-8 text file, leaving every other byte — digits, punctuation,
whitespace, control characters, and all non-ASCII sequences — untouched.

## Stage 1: what it does

`main.ts` reads the single file in `/input`, walks the raw bytes once, and
writes the case-swapped copy to `/output` with the same basename and a
`.out` extension. Working on bytes directly (never decoding to a string)
keeps multi-byte UTF-8 sequences, byte-order marks, and non-ASCII letters
like `é`, `Σ`, `ß`, or the long s byte-exact, which is exactly what the
brief demands: only the 52 ASCII letters change.

- `0x41–0x5A` (A–Z) → `+32`
- `0x61–0x7A` (a–z) → `−32`
- everything else → unchanged, byte for byte

Line structure survives automatically because `0x0A` is not a letter.

## Stage 2: why it is built this way

The bounty ranks by **compressed size**, not raw byte count, so the goal is
a source whose bytes are highly predictable to the size model. A single
pass over a `Buffer` with two range checks is both the shortest correct
shape and the most predictable one: no lookup tables, no `toUpperCase`
(which wrongly touches non-ASCII letters like `İ` or `K`), no line
splitting, no streaming decode that could split a multi-byte sequence at a
chunk boundary. The input can be handled whole — texts are under 460,000
bytes — so one `readFileSync` and one `writeFileSync` cover every hidden
case well inside the 4-second limit.

## Running

```sh
node main.ts   # reads /input/<id>.in, writes /output/<id>.out
```

## License

MIT — see [LICENSE](LICENSE).
