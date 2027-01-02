---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c850a6867ec73c2b90ee0764984bc197089ce47880768d0da12763073414a101
title: HTTP Versions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/ocapi/current/httpversions.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/httpversions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 227df1c3384a88494330ee5e7455500e67052ca61a527fb9fd07b88d30ca5f9a
products:
  - B2C Commerce
---
# HTTP Versions

OCAPI expects requests and returns responses by default with HTTP version 1.1. However, it is possible to use HTTP version 2 if the instance belongs to the Primary Instance Group \(Production, Staging, and Development\) or is an On-Demand Sandbox \(ODS\). This page describes the difference in HTTP header formats regarding the versions.

## HTTP/1.1

In HTTP/1.1, header names are **case-insensitive**, as per [RFC 2616, Hypertext Transfer Protocol — HTTP/1.1, Section 4.2](https://www.rfc-editor.org/rfc/rfc2616#section-4.2):

Each header field consists of a name followed by a colon (":") and the field value. Field names are case-insensitive.

This means that a specific format must not be assumed by the server or client. Therefore, the response may contain header names in a mixed-case format:

```
Accept-Ranges: bytes
x-dw-request-base-id: RgFS4PN7HWQCABqs
Allow: GET,HEAD,OPTIONS
X-Content-Type-Options: nosniff
x-dw-version-status: deprecated
Cache-Control: max-age=0,no-cache,no-store,must-revalidate
jweb: y
Content-Type: application/json;charset=UTF-8
Content-Length: 864
```

## HTTP/2

In HTTP/2, header names must be **lowercase**, as per [RFC 7540, Hypertext Transfer Protocol Version 2 \(HTTP/2\), Section 8.1.2](https://www.rfc-editor.org/rfc/rfc7540#section-8.1.2):

Just as in HTTP/1.x, header field names are strings of ASCII characters that are compared in a case-insensitive fashion.
However, header field names MUST be converted to lowercase prior to their encoding in HTTP/2. A request or response
containing uppercase header field names MUST be treated as malformed (Section 8.1.2.6).

This means that uppercase header names in the request must not be accepted and the response will always have lowercase names:

```
accept-ranges: bytes
x-dw-request-base-id: RgFS4PN7HWQCABqs
allow: GET,HEAD,OPTIONS
x-content-type-options: nosniff
x-dw-version-status: deprecated
cache-control: max-age=0,no-cache,no-store,must-revalidate
jweb: y
content-type: application/json;charset=UTF-8
content-length: 864
```

## Additional Information

Usually, HTTP clients capable of HTTP/2 will automatically do the format conversion. But it should be noted that header names have been case-insensitive since the publishing of HTTP/1.1 in 1999. As a consequence, code that behaves as case-sensitive \(i.e. it assumes a specific case\) should be fixed in order to avoid issues with future HTTP standards.
