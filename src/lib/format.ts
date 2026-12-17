/** Une las dos últimas palabras, para que un párrafo no termine en una sola. */
export const noOrphan = (text: string) => text.replace(/\s+(\S+)\s*$/, " $1");
