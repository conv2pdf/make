function fileErrorMessage(code) {
    // The message for a Conv2pdf error code about the file sent or the web page asked for: what
    // it holds, its password, its pages. An empty string for any other code, so that the Base
    // falls back on errorMessage.
    const messages = {
        unsupported_content: "The file does not match this module. Conv2pdf checks the content of the file, not only its name.",
        unsupported_media_type: "Conv2pdf does not accept this type of file for this module.",
        empty_file: "The file is empty.",
        source_unreadable: "Conv2pdf could not read this file.",
        password_protected: "The file is protected with a password. For a PDF, remove it first with the Remove a password from a PDF module. A DRM-protected e-book or a locked iWork document cannot be converted.",
        needs_password: "The PDF asks for a password to open. Fill in the PDF password field, or remove it first with the Remove a password from a PDF module.",
        wrong_password: "The password of the PDF is wrong.",
        pdf_already_protected: "This PDF is already protected with a password.",
        pdf_not_protected: "This PDF has no password to remove.",
        pdf_scanned_needs_ocr: "This PDF is a scan without text, so it cannot be converted to Word.",
        pdf_too_many_pages: "The PDF has too many pages for this module.",
        too_many_pages: "The document has too many pages for this module.",
        unsupported_format: "Conv2pdf cannot read this image format. Use a PNG, JPG, WebP, GIF or TIFF image.",
        epub_blank_output: "This e-book cannot be converted: its pages are full-screen images (comics, picture books, manga), and their layout does not survive the conversion to PDF.",
        epub_too_long: "The e-book is longer than the 1,500 pages Conv2pdf converts at once.",
        pdf_single_page: "This PDF has a single page: there is nothing to split.",
        ps_blank_output: "This PostScript file draws no page: a file that only holds a font or a library of procedures, or whose program fails, produces none.",
        html_blank_output: "This HTML file prints as a blank page: nothing in it is drawn when printed. It may be empty, or hide its content for printing.",
        markdown_blank_output: "This Markdown file has nothing to lay out: it is empty, or holds only its front matter.",
        numbers_no_table: "This Numbers file contains no table, and Conv2pdf converts only the tables of a Numbers file. For its charts, images and text boxes, open it in Numbers and choose File > Export To > PDF.",
        invalid_url: "This web page address cannot be converted.",
        url_unreachable: "The web page could not be reached. Check the address, and that the site is online and public.",
        url_http_error: "The web page answered with an error. Check that the address opens in a browser without signing in: Conv2pdf opens the page without a session.",
        url_blocked: "The web page leads to a private network address: Conv2pdf only opens public web pages, and the page or one of its redirects points to a private or local network.",
        url_blank_page: "The web page prints as a blank page: its content may need a login, or be hidden for printing.",
    };
    // hasOwnProperty: a value such as "constructor" must not reach Object.prototype.
    return Object.prototype.hasOwnProperty.call(messages, code) ? messages[code] : "";
}
