---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b8483c361aff1fe2dd682d344ebef4407346fea484b2bdab3f4de5ea38b11f8
title: SCAPI Response Compression
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/response-compression.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/response-compression.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e100b2340eba901c33935206e943d374dce986c665c46c22663bdb973c24ae9a
products:
  - B2C Commerce
---
# SCAPI Response Compression

Compressed responses reduce the amount of data transferred between B2C Commerce and your API client. The larger the response, the bigger the benefit.

SCAPI compresses a response only if the request includes the `Accept-Encoding` header.

## Recommended Accept-Encoding Header

Include both Brotli and Gzip in the `Accept-Encoding` header of every SCAPI request:

```http
Accept-Encoding: br, gzip
```

The B2C Commerce web tier compresses larger responses with Gzip, and the CDN compresses smaller responses with Brotli. SCAPI doesn't compress the smallest responses or error responses.

To turn off compression, omit the `Accept-Encoding` header.

## Response Encoding by Request Header

| `Accept-Encoding` Request Header | `Content-Encoding` of the Response                                        |
| -------------------------------- | ------------------------------------------------------------------------- |
| `br, gzip` (recommended)         | `gzip` (web tier) for larger responses, `br` (CDN) for smaller responses  |
| `gzip`                           | `gzip`                                                                    |
| Not sent                         | Uncompressed                                                              |
