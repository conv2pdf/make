function urlCause(cause) {
    // Why Conv2pdf refuses a web page address, from the `cause` field of `invalid_url`. An
    // empty string for a cause without a message.
    const causes = {
        malformed: "Write the full address, starting with https:// or http://.",
        scheme: "Only http and https addresses can be converted.",
        credentials: "Remove the user name and password from the address: Conv2pdf opens the page without signing in.",
        private_address: "Conv2pdf only opens public web pages, not addresses of a private or local network.",
        local_name: "Conv2pdf only opens public web pages, not names of a local network.",
        too_long: "The address is too long.",
    };
    // hasOwnProperty: a value such as "constructor" must not reach Object.prototype.
    return Object.prototype.hasOwnProperty.call(causes, cause) ? causes[cause] : "";
}
