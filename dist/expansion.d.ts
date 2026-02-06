/**
 * Deterministic Semantic Expansion Service
 *
 * Emulates embedding-style semantic matching using static lookup tables:
 * 1. Synonym Ring - WordNet-lite mappings
 * 2. Phonetic Hash - Metaphone for typo tolerance (future)
 *
 * Standard 095: Deterministic Semantic Expansion Protocol
 */
/**
 * Load the synonym ring from JSON file
 */
export declare function loadSynonymRing(customPath?: string): boolean;
/**
 * Expand a single term to its semantic equivalents
 */
export declare function expandTerm(term: string): {
    original: string;
    synonyms: string[];
};
/**
 * Expand multiple terms (from a parsed query)
 */
export declare function expandTerms(terms: string[]): string[];
/**
 * Expand a query string and return expanded version
 */
export declare function expandQuery(query: string): string;
/**
 * Check if synonym ring is loaded
 */
export declare function isExpansionReady(): boolean;
//# sourceMappingURL=expansion.d.ts.map