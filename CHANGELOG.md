# Changelog

## Unreleased

- New modules, so that every Conv2pdf API tool is available in Make: Convert an XPS document to PDF (`xps-to-pdf`), for XPS and OpenXPS documents (.xps, .oxps); Convert a PostScript file to PDF (`ps-to-pdf`), for PS and EPS files; Convert an HTML file to PDF (`html-to-pdf`); Convert a web page to PDF (`url-to-pdf`), which takes the address of a public page and no file; and Split a PDF (`split-pdf`), which puts every page of a PDF in its own PDF file, returned in a ZIP file.
- New module Convert a Markdown file to PDF (`markdown-to-pdf`), in Convert files: a Markdown file, saved as UTF-8, laid out as GitHub shows it, with its tables, task lists, highlighted code and math. A Markdown file mapped to another module gets a message that names it; a file that is not UTF-8, or that has nothing to lay out (`markdown_blank_output`), gets a message that says so.
- Extract pages from a PDF calls the `extract-pages` tool. It called `split-pdf` with a `ranges` field, which the API still serves as an extraction.
- A file that another module expects, such as an XPS document, a PostScript file or an HTML file, gets a message that names that module.
- A document with too many pages gets a message with its page count and the limit of the module, when Conv2pdf returns them.
- The errors of the new tools get their own messages: a refused web page address says why, and a page that answers with an error gives its HTTP status.
- The error messages moved from the common data, which Make locks once an app is approved, to three custom IML functions: `errorMessage`, `contentHint` and `urlCause`. The messages are unchanged; a refused web page address whose cause has no message no longer leaves a double space before the error code.
- Add page numbers to a PDF: the format that writes the total is labelled X / N (for example 3 / 12), which is what the module writes. It said Page X of N.
- The app is named Conv2pdf in Make, and its description lists e-books, XPS, PostScript, HTML files, web pages and splitting. The deploy script now sends the name and description of `app.json`, which only the creation of the app sent.
- The Conv2pdf API sells packs, paid once and valid 12 months from the latest pack, instead of monthly plans: a used-up or expired balance gets a message that points to the packs, and the size and merge limits are those of the free trial and of the packs. The quota that every module returns drops the billing period end and the quota reset date, which the API now leaves empty, and its expiry date, set on every account, is labelled Valid until.
- The Conv2pdf API converts Apple Numbers spreadsheets (.numbers) since December 6, as their tables only, without their charts, images or text boxes. The help of the File name field of Convert a document to PDF, the README and the message for an Apple file named without its extension no longer say that Numbers is not converted, and a Numbers file with no table (`numbers_no_table`) gets a message that says so.
- The logo is larger: the arrows fill the square, as in the logos of other Make apps, so the app is easier to recognise at small sizes.
