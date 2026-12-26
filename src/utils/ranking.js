// ============================================================================
// Orden por NUESTRA nota (de mayor a menor). Úsalo siempre que la página pinte
// posiciones (01, 02, 03…): un puesto solo significa algo si sale de la nota.
// A igual nota se respeta el orden del data file.
// ============================================================================
import { getEditorialScore } from "../data/EditorialScores.js";

const nota = (p) => getEditorialScore(p?.slug)?.rating ?? 0;

export const sortByScore = (products = []) =>
  [...products].sort((a, b) => nota(b) - nota(a));
