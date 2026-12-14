it('returns the message of an error code about the file or the web page', () => {
    assert.strictEqual(
        fileErrorMessage('markdown_blank_output'),
        'This Markdown file has nothing to lay out: it is empty, or holds only its front matter.'
    );
    assert.strictEqual(
        fileErrorMessage('numbers_no_table'),
        'This Numbers file contains no table, and Conv2pdf converts only the tables of a Numbers file. For its charts, images and text boxes, open it in Numbers and choose File > Export To > PDF.'
    );
    assert.strictEqual(fileErrorMessage('wrong_password'), 'The password of the PDF is wrong.');
});

it('returns an empty string for any other code, so that the Base falls back on errorMessage', () => {
    assert.strictEqual(fileErrorMessage('rate_limited'), '');
    assert.strictEqual(fileErrorMessage('a_future_code'), '');
    assert.strictEqual(fileErrorMessage(undefined), '');
    assert.strictEqual(fileErrorMessage(null), '');
    assert.strictEqual(fileErrorMessage(''), '');
});

it('does not read the properties of Object.prototype', () => {
    assert.strictEqual(fileErrorMessage('constructor'), '');
    assert.strictEqual(fileErrorMessage('toString'), '');
});
