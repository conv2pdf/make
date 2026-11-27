it('explains why the address is refused', () => {
    assert.strictEqual(urlCause('scheme'), 'Only http and https addresses can be converted.');
    assert.strictEqual(
        urlCause('private_address'),
        'Conv2pdf only opens public web pages, not addresses of a private or local network.'
    );
});

it('returns an empty string for a cause without a message, or none', () => {
    assert.strictEqual(urlCause('a_future_cause'), '');
    assert.strictEqual(urlCause(undefined), '');
    assert.strictEqual(urlCause('constructor'), '');
});
