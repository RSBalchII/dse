"use strict";
/**
 * Deterministic Semantic Expansion Service
 *
 * Emulates embedding-style semantic matching using static lookup tables:
 * 1. Synonym Ring - WordNet-lite mappings
 * 2. Phonetic Hash - Metaphone for typo tolerance (future)
 *
 * Standard 095: Deterministic Semantic Expansion Protocol
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadSynonymRing = loadSynonymRing;
exports.expandTerm = expandTerm;
exports.expandTerms = expandTerms;
exports.expandQuery = expandQuery;
exports.isExpansionReady = isExpansionReady;
const fs_1 = require("fs");
const path_1 = require("path");
// In-memory synonym ring
let synonymRing = {};
let reverseIndex = {}; // Maps synonyms back to canonical terms
let isLoaded = false;
/**
 * Load the synonym ring from JSON file
 */
function loadSynonymRing(customPath) {
    const defaultPath = (0, path_1.join)(__dirname, '../data/synonyms.json');
    const ringPath = customPath || defaultPath;
    try {
        if (!(0, fs_1.existsSync)(ringPath)) {
            console.warn(`[SemanticExpansion] Synonym ring not found at: ${ringPath}`);
            return false;
        }
        const data = (0, fs_1.readFileSync)(ringPath, 'utf-8');
        synonymRing = JSON.parse(data);
        // Build reverse index for bidirectional lookup
        reverseIndex = {};
        for (const [canonical, synonyms] of Object.entries(synonymRing)) {
            for (const syn of synonyms) {
                if (!reverseIndex[syn.toLowerCase()]) {
                    reverseIndex[syn.toLowerCase()] = [];
                }
                reverseIndex[syn.toLowerCase()].push(canonical);
            }
        }
        const termCount = Object.keys(synonymRing).length;
        console.log(`[SemanticExpansion] Loaded synonym ring: ${termCount} terms`);
        isLoaded = true;
        return true;
    }
    catch (e) {
        console.error('[SemanticExpansion] Failed to load synonym ring:', e);
        return false;
    }
}
/**
 * Expand a single term to its semantic equivalents
 */
function expandTerm(term) {
    const normalized = term.toLowerCase().trim();
    const result = {
        original: term,
        synonyms: [],
    };
    // Lazy load
    if (!isLoaded) {
        loadSynonymRing();
    }
    // 1. Direct synonym lookup (canonical → synonyms)
    if (synonymRing[normalized]) {
        result.synonyms = [...synonymRing[normalized]];
    }
    // 2. Reverse lookup (synonym → canonicals)
    if (reverseIndex[normalized]) {
        for (const canonical of reverseIndex[normalized]) {
            if (!result.synonyms.includes(canonical)) {
                result.synonyms.push(canonical);
            }
            // Also add other synonyms of the canonical term
            if (synonymRing[canonical]) {
                for (const s of synonymRing[canonical]) {
                    if (s.toLowerCase() !== normalized && !result.synonyms.includes(s)) {
                        result.synonyms.push(s);
                    }
                }
            }
        }
    }
    return result;
}
/**
 * Expand multiple terms (from a parsed query)
 */
function expandTerms(terms) {
    const expanded = new Set();
    for (const term of terms) {
        expanded.add(term);
        const result = expandTerm(term);
        result.synonyms.forEach(s => expanded.add(s.toLowerCase()));
    }
    return Array.from(expanded);
}
/**
 * Expand a query string and return expanded version
 */
function expandQuery(query) {
    const words = query.toLowerCase().split(/\s+/).filter(w => w.length > 2);
    const expanded = expandTerms(words);
    return expanded.join(' ');
}
/**
 * Check if synonym ring is loaded
 */
function isExpansionReady() {
    return isLoaded && Object.keys(synonymRing).length > 0;
}
//# sourceMappingURL=expansion.js.map