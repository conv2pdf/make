# Conv2pdf for Make

The [Make](https://www.make.com) app of the [Conv2pdf API](https://conv2pdf.com/en/api/): it converts Word, Excel, PowerPoint, Pages, images, HEIC photos, EPUB e-books, XPS, PostScript, Markdown and HTML files and web pages to PDF, merges, splits, compresses, numbers and secures PDFs, and converts PDFs to Word, on servers in France.

## Modules

| Group | Module | Conv2pdf tool |
| --- | --- | --- |
| Convert files | Convert a document to PDF | `office-to-pdf` |
| | Convert an image to PDF | `image-to-pdf` |
| | Convert a HEIC photo to PDF | `heic-to-pdf` |
| | Convert a HEIC photo to JPG | `heic-to-jpg` |
| | Convert an e-book to PDF | `epub-to-pdf` |
| | Convert an XPS document to PDF | `xps-to-pdf` |
| | Convert a PostScript file to PDF | `ps-to-pdf` |
| | Convert an HTML file to PDF | `html-to-pdf` |
| | Convert a Markdown file to PDF | `markdown-to-pdf` |
| | Convert a web page to PDF | `url-to-pdf` |
| | Convert a PDF to Word | `pdf-to-word` |
| | Convert a PDF to images | `pdf-to-image` |
| Edit PDFs | Merge PDFs | `merge-pdf` |
| | Extract pages from a PDF | `extract-pages` |
| | Split a PDF | `split-pdf` |
| | Rotate a PDF | `rotate-pdf` |
| | Add page numbers to a PDF | `page-numbers-pdf` |
| | Add a watermark to a PDF | `watermark-pdf` |
| | Compress a PDF | `compress-pdf` |
| Secure PDFs | Protect a PDF with a password | `protect-pdf` |
| | Remove a password from a PDF | `unlock-pdf` |
| Account | Get quota | `GET /v1/quota` |
| Other | Make an API call | any path under `https://api.conv2pdf.com` |

Each file module sends the mapped file to `POST /v1/convert/{tool}` as multipart/form-data, then downloads the result from `GET /v1/download/{job_id}` in the same module and returns it as a Make file, with its size and the quota of the API key. Convert a web page to PDF sends the address of the page in the `url` field instead of a file. Conv2pdf deletes the files one hour after the conversion.

The connection asks for a Conv2pdf API key, created in the Developer tab of the [Conv2pdf dashboard](https://conv2pdf.com/en/dashboard/#developer), and checks it against `GET /v1/quota`, which uses no conversion. The key is sent only to `api.conv2pdf.com`.

## How it behaves

- The error codes of Conv2pdf decide the Make error type. A problem with the file or the options of the run (`unsupported_content`, `file_too_large`, `pdf_scanned_needs_ocr`, `conversion_failed`...) raises a `DataError`, which Make can keep as an incomplete execution. A file that another module expects, such as an e-book, an XPS document or a Markdown file, gets a message that names that module, a Markdown file that is not UTF-8 gets a message that says so, and `too_many_pages` gives the page count of the document and the limit of the module. A refused web page address gets the reason Conv2pdf gives (`cause`), and a page that answers with an error gets its HTTP status. A revoked key raises `InvalidAccessTokenError`, which deactivates the scenario.
- Conv2pdf answers `429` both for a used-up quota and for the rate limit: `quota_exceeded` becomes a `RuntimeError`, since retrying cannot help, and `rate_limited` stays a `RateLimitError`, which Make retries after a pause. `5xx` answers such as `503 server_busy` are `ConnectionError`s, which Make retries.
- The eight modules whose tool opens a protected PDF (Convert a PDF to Word, Convert a PDF to images, Extract pages, Split, Rotate, Add page numbers, Add a watermark, Compress) send the optional **PDF password** field as `password`; the logs hide it, like the API key.
- The messages are in four custom IML functions, called by the error handling of the Base: `fileErrorMessage` for the error codes about the file or the web page, `errorMessage` for the other Conv2pdf error codes (Make accepts 5,000 characters of code per function), `contentHint` for a file that another module expects, and `urlCause` for a refused web page address (`src/functions`). They are app code, so a new error code gets its message even after the app is approved; the common data only holds the request timeout.
- A conversion can take up to 90 seconds on Conv2pdf's side: the app raises Make's 40-second request timeout to 120 seconds, like the Conv2pdf node for n8n.

## Development

The source follows Make's local development layout: `src/makecomapp.json` lists the components and their files, and the Make Apps Editor for VS Code can open it. `scripts/make-app.mjs` checks the files, runs the tests of the IML functions in Node and deploys them through the [SDK Apps API](https://developers.make.com/api-documentation/api-reference/sdk-apps), with no dependencies:

```bash
node scripts/make-app.mjs check
node scripts/make-app.mjs deploy --icon
```

Deploying needs a Make API token with the `sdk-apps:read` and `sdk-apps:write` scopes, in `MAKE_API_TOKEN` or in `.secrets/apikey` (ignored by git). `branding/make-logo-512.png` is the logo: Make paints its transparent areas in the theme colour `#E44A30` and its black areas in white. Make draws the logo in a circle with its own margin, so the arrows fill the square almost to its edges.

## License

MIT
