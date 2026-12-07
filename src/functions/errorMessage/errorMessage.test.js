it('returns the message of an error code', () => {
    assert.strictEqual(
        errorMessage('invalid_page_range'),
        'Invalid page range. Use page numbers and ranges, for example 1-5,7,10-12.'
    );
    assert.strictEqual(errorMessage('rate_limited'), 'Conv2pdf accepts 20 conversions per minute per API key.');
    assert.strictEqual(
        errorMessage('markdown_blank_output'),
        'This Markdown file has nothing to lay out: it is empty, or holds only its front matter.'
    );
    assert.strictEqual(
        errorMessage('numbers_no_table'),
        'This Numbers file contains no table, and Conv2pdf converts only the tables of a Numbers file. For its charts, images and text boxes, open it in Numbers and choose File > Export To > PDF.'
    );
});

it('falls back on a generic message for an unknown or missing code', () => {
    assert.strictEqual(errorMessage('a_future_code'), 'Conv2pdf refused the request.');
    assert.strictEqual(errorMessage(undefined), 'Conv2pdf refused the request.');
    assert.strictEqual(errorMessage(null), 'Conv2pdf refused the request.');
    assert.strictEqual(errorMessage(''), 'Conv2pdf refused the request.');
});

it('does not read the properties of Object.prototype', () => {
    assert.strictEqual(errorMessage('constructor'), 'Conv2pdf refused the request.');
    assert.strictEqual(errorMessage('toString'), 'Conv2pdf refused the request.');
});
