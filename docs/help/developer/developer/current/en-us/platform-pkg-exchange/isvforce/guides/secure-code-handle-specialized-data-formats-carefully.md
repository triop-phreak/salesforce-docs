---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ea250cb9fc475edea55616f8cc24c0b65f14402aec4c00914c3800c1ed3f0f3
title: Handle Specialized Data Formats Carefully
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-handle-specialized-data-formats-carefully.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-handle-specialized-data-formats-carefully.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85eee6e7310060b5b47b1d78987925c05ae1a91fdd00f11f4b83d96ca6d30627
products:
  - AppExchange
---

# Handle Specialized Data Formats Carefully

If your connector handles these specialized formats, apply these security practices.

## Parse XML with Safe Defaults

If your connector parses XML responses, keep the parser defaults unchanged. When you enable externalEntities or supportDtd, you expose the connector to XML External Entity (XXE) attacks and entity-expansion denial-of-service (the "Billion Laughs" attack).

**Do:** Call read(payload.xml, "application/xml") with no parser options.

**Don't:** Set externalEntities: true or supportDtd: true to work around a parsing issue.


## Example
**Vulnerable**

```nolang
read(payload.xml, "application/xml", { externalEntities: true, supportDtd: true })
```

**Secure**

```nolang
read(payload.xml, "application/xml", { externalEntities: false, supportDtd: false })
```

## Sanitize CSV Output

If your connector returns CSV, escape leading characters that spreadsheet apps interpret as formulas. A cell that starts with =, +, -, @, a tab, or a carriage return can run arbitrary commands when someone opens the CSV in Excel or Google Sheets.

**Do:** Prefix risky leading characters with a single quote before you write the CSV.

**Don't:** Write user-controlled strings into CSV cells without escaping.


## Example
**Vulnerable**

```nolang
payload.rows
```

**Secure**

```nolang
payload.rows map ((r) -> r update {
  case v at .comment ->
    if (((v default "") as String) matches /^[=+\-@\x09\x0d].*/)
      ("'" ++ (v as String))
    else (v as String)
})
```

## Validate Multipart File Uploads

If your connector accepts file uploads, multipart parts expose filenames, headers, and content verbatim, with no built-in validation of size, type, or path.

**Do:** Validate the file type and size, and sanitize filenames before you process or forward the file.

**Don't:** Pass multipart content to downstream components unchecked.


## Example
**Vulnerable**

```nolang
payload.parts mapObject ((v, k) -> { (k): v })
```

**Secure**

```nolang
payload.parts filterObject ((v, k) ->
  ((v.headers."Content-Type" default "") in ["image/png", "image/jpeg"])
  and (sizeOf(v.content default ("" as Binary)) < 5_000_000)
)
```

## Cap Excel Upload Size

If your connector reads Excel files, oversized or highly compressed .xlsx archives can expand to gigabytes (zip bombs) and exhaust memory or storage. Size checks alone don't stop all zip-bomb variants.

**Do:** Cap the binary size of an Excel upload before you call read(..., "application/xlsx").

**Don't:** Pass application/xlsx input through without a size check.


## Example
**Vulnerable**

```nolang
read(payload.xlsxBinary, "application/xlsx")
```

**Secure**

```nolang
if (sizeOf(payload.xlsxBinary) <= 5_000_000)
  read(payload.xlsxBinary, "application/xlsx")
else
  fail("file-too-large")
```

