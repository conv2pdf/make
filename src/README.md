# Conv2pdf

[Conv2pdf](https://conv2pdf.com/en/api/) converts Word, Excel, PowerPoint, Pages, images, HEIC photos, EPUB e-books, XPS, PostScript and HTML files and web pages to PDF, merges, splits, compresses, numbers and secures PDFs, and converts PDFs to Word, on servers in France.

## Connect Conv2pdf to Make

1. Sign in to your [Conv2pdf account](https://conv2pdf.com/en/login/).
2. In the [Developer tab](https://conv2pdf.com/en/dashboard/#developer) of the dashboard, create an API key and copy it. The first key opens the free trial: 100 conversions, valid 12 months. Conv2pdf shows a key only once, when you create it.
3. In Make, add a Conv2pdf module to a scenario, click **Create a connection** and paste the key in **API key**.

Make checks the key by reading its quota, which uses no conversion.

## Modules

Every module but Convert a web page to PDF takes a file from a previous module, for example a file downloaded from Google Drive or received by email. Each returns the result as a file for the next modules, with its size and the quota of the API key. Each module uses one conversion.

- **Convert files**: Convert a document to PDF, Convert an image to PDF, Convert a HEIC photo to PDF, Convert a HEIC photo to JPG, Convert an e-book to PDF, Convert an XPS document to PDF, Convert a PostScript file to PDF, Convert an HTML file to PDF, Convert a web page to PDF (from its address, without a file), Convert a PDF to Word, Convert a PDF to images (a ZIP file of PNG or JPG images).
- **Edit PDFs**: Merge PDFs, Extract pages from a PDF, Split a PDF (one PDF per page, in a ZIP file), Rotate a PDF, Add page numbers to a PDF, Add a watermark to a PDF, Compress a PDF.
- **Secure PDFs**: Protect a PDF with a password, Remove a password from a PDF.
- **Get quota** returns the balance of the API key, the conversions used and the date until which they are valid.
- **Make an API call** sends any request to the [Conv2pdf API](https://conv2pdf.com/en/api/docs/) with your connection.

The modules that read a PDF, except Merge PDFs, have a **PDF password** field for a PDF that asks for a password to open. The result has no password. A Pages document must keep its `.pages` name and a Numbers spreadsheet its `.numbers` name: only the name tells them apart. A Numbers spreadsheet comes out as its tables only, without its charts, images or text boxes. Keynote presentations are not converted.

To merge PDFs that come from several bundles, collect them with an **Array aggregator** and map the array to **PDFs**.

## Limits and errors

- During the free trial, files can weigh up to 10 MB and merging takes 2 PDFs at a time. From the first pack, files can weigh 200 MB and merging takes up to 20 PDFs. A pack is bought once, with no subscription, and the balance is valid 12 months from the latest pack. [Pricing](https://conv2pdf.com/en/api/pricing/).
- A file that the module cannot process (wrong type, empty, protected, a scan without text for Word) raises a data error: with **Allow storing of incomplete executions** on, the bundle waits in the incomplete executions and the scenario goes on. Failed conversions do not count against the quota.
- An invalid or revoked API key deactivates the scenario: create a new key and update the connection.
- When the balance is used up or has expired, the run fails with a link to the packs.
- The API accepts 20 conversions per minute per key. Past that, Make pauses the scenario for a while and resumes it.
- A conversion can take up to a minute and a half, so the app waits up to 120 seconds for an answer.

Conv2pdf deletes the uploaded and converted files one hour after the conversion.
