function errorMessage(code) {
    // The message for a Conv2pdf error code (the `error` field of an error answer) about the
    // account, the quota, the request or the conversion. The error handling of the Base calls it
    // for every error, with or without a code, after fileErrorMessage, which covers the codes
    // about the file or the web page: Make accepts at most 5,000 characters per function.
    const messages = {
        missing_bearer_token: "The request has no Conv2pdf API key.",
        invalid_api_key: "The Conv2pdf API key is invalid or has been revoked. Create a key in the Developer tab of your Conv2pdf dashboard and update the connection.",
        account_not_provisioned: "This API key has no Conv2pdf API account. Open the Developer tab of your Conv2pdf dashboard: https://conv2pdf.com/en/dashboard/#developer",
        quota_exceeded: "The Conv2pdf balance of this API key is used up. Buy a pack to keep converting: https://conv2pdf.com/en/api/pricing/",
        credits_expired: "The Conv2pdf balance of this API key has expired. Buy a pack to keep converting: https://conv2pdf.com/en/api/pricing/",
        rate_limited: "Conv2pdf accepts 20 conversions per minute per API key.",
        server_busy: "The Conv2pdf conversion queue is full.",
        file_too_large: "The file is larger than your Conv2pdf account allows: 10 MB per file during the free trial, 200 MB from the first pack. Pricing: https://conv2pdf.com/en/api/pricing/",
        plan_limit_files: "Your Conv2pdf account does not merge that many files at once: 2 during the free trial, up to 20 from the first pack. Pricing: https://conv2pdf.com/en/api/pricing/",
        not_enough_files: "Merging needs at least 2 PDFs.",
        too_many_files: "Conv2pdf merges up to 20 PDFs at a time.",
        password_too_short: "The password must be at least 6 characters long.",
        password_too_long: "The password must be 64 characters or fewer.",
        invalid_page_range: "Invalid page range. Use page numbers and ranges, for example 1-5,7,10-12.",
        unsupported_characters: "The watermark text contains characters that cannot be rendered.",
        output_too_large: "The result is too large to be delivered.",
        conversion_failed: "Conv2pdf could not process this file. Failed conversions do not count against your quota.",
        conversion_timeout: "The conversion took too long and was stopped. Failed conversions do not count against your quota.",
        file_expired: "The converted file is no longer available on Conv2pdf.",
        job_deleted: "The conversion was deleted on Conv2pdf before it could be downloaded.",
        job_not_found: "Conv2pdf does not know this conversion.",
        tool_not_found: "Conv2pdf does not have this tool.",
        payload_too_large: "The request is larger than Conv2pdf accepts: 220 MB for the files and fields together.",
        too_many_parts: "The request has too many parts: Conv2pdf accepts 20 files and 10 fields at most.",
        field_required: "A required field is empty, such as the pages to extract or the watermark text.",
        invalid_rotation: "The rotation is not one Conv2pdf accepts: 90, 180 or 270.",
        invalid_quality: "The quality is not one Conv2pdf accepts: low, medium or high.",
        invalid_format: "The format is not one Conv2pdf accepts for this module.",
        no_file_expected: "Convert a web page to PDF takes the address of a page, not a file.",
    };
    // hasOwnProperty: a value such as "constructor" must not reach Object.prototype.
    return Object.prototype.hasOwnProperty.call(messages, code) ? messages[code] : "Conv2pdf refused the request.";
}
