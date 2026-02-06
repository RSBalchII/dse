// Simple test to verify DSE functionality
const { expandTerm, isExpansionReady, loadSynonymRing, expandTerms, expandQuery } = require('./dist');

console.log('Testing DSE functionality...\n');

// Check if expansion is ready
console.log('Is expansion ready?', isExpansionReady());

// Load the synonym ring
console.log('\nLoading synonym ring...');
const loaded = loadSynonymRing();
console.log('Load successful?', loaded);

// Test expanding a term
console.log('\nTesting expandTerm("car"):');
const result = expandTerm('car');
console.log(result);

// Test expanding another term
console.log('\nTesting expandTerm("happy"):');
const happyResult = expandTerm('happy');
console.log(happyResult);

// Test expanding multiple terms
console.log('\nTesting expandTerms(["car", "happy"]):');
const multipleResults = expandTerms(['car', 'happy']);
console.log(multipleResults);

// Test expanding a query
console.log('\nTesting expandQuery("fast car"):');
const queryResult = expandQuery('fast car');
console.log(queryResult);

console.log('\nDSE functionality test completed!');