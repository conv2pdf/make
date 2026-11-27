it('names the module that takes the detected file', () => {
    assert.strictEqual(contentHint('epub'), 'This file is an EPUB e-book: use the Convert an e-book to PDF module.');
    assert.strictEqual(contentHint('xps'), 'This file is an XPS document: use the Convert an XPS document to PDF module.');
});

it('returns an empty string for any other type, or none', () => {
    assert.strictEqual(contentHint('pdf'), '');
    assert.strictEqual(contentHint(undefined), '');
    assert.strictEqual(contentHint(null), '');
    assert.strictEqual(contentHint('constructor'), '');
});
