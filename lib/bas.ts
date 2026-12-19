// Lägger till sökvägsprefixet om sajten ligger i en undermapp (BASE_PATH). Normalt tomt.
export const BAS = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function medBas(sokvag: string) {
  return `${BAS}${sokvag}`;
}
