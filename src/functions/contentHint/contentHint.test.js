it('names the module that takes the detected file', () => {
    assert.strictEqual(contentHint('epub'), 'This file is an EPUB e-book: use the Convert an e-book to PDF module.');
    assert.strictEqual(contentHint('xps'), 'This file is an XPS document: use the Convert an XPS document to PDF module.');
    assert.strictEqual(contentHint('markdown'), 'This file is a Markdown document: use the Convert a Markdown file to PDF module.');
});

it('names the extensions of the Apple documents that Conv2pdf converts', () => {
    assert.strictEqual(
        contentHint('iwork'),
        'Conv2pdf converts Apple Pages documents and Numbers spreadsheets, named with their .pages or .numbers extension.'
    );
    assert.strictEqual(contentHint('iwork_numbers'), '');
});

it('asks for UTF-8 when a Markdown file is not', () => {
    assert.strictEqual(
        contentHint('text_encoding'),
        'This Markdown file is not saved as UTF-8, and its accented characters would come out garbled. Save it as UTF-8 and try again.'
    );
});

it('returns an empty string for any other type, or none', () => {
    assert.strictEqual(contentHint('pdf'), '');
    assert.strictEqual(contentHint(undefined), '');
    assert.strictEqual(contentHint(null), '');
    assert.strictEqual(contentHint('constructor'), '');
});
