// The message for the `detected_type` field that Conv2pdf adds to `unsupported_content`:
// a file that another module expects, or a Markdown file that is not UTF-8. An empty
// string for any other type, so that the Base falls back on the message of the error code.
function contentHint(detectedType) {
    const hints = {
        epub: "This file is an EPUB e-book: use the Convert an e-book to PDF module.",
        xps: "This file is an XPS document: use the Convert an XPS document to PDF module.",
        postscript: "This file is PostScript or EPS: use the Convert a PostScript file to PDF module.",
        html: "This file contains a web page, not the expected document. Map the file itself: a share or preview link returns the page that displays the file. To convert an HTML file, use the Convert an HTML file to PDF module.",
        markdown: "This file is a Markdown document: use the Convert a Markdown file to PDF module.",
        text_encoding: "This Markdown file is not saved as UTF-8, and its accented characters would come out garbled. Save it as UTF-8 and try again.",
        iwork_numbers: "This file is a Numbers spreadsheet, which Conv2pdf does not convert. Open it in Numbers and choose File > Export To > PDF.",
        iwork_keynote: "This file is a Keynote presentation, which Conv2pdf does not convert. Open it in Keynote and choose File > Export To > PDF.",
        iwork: "Conv2pdf converts Apple Pages documents only, named with their .pages extension.",
    };
    // hasOwnProperty: a value such as "constructor" must not reach Object.prototype.
    return Object.prototype.hasOwnProperty.call(hints, detectedType) ? hints[detectedType] : "";
}
