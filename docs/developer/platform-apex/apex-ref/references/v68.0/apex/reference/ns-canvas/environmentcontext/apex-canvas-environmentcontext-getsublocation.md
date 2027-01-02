---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9d6439cb1b3670dc9217e9d26136c02cccb844b4ae8f10d81c6cc4b5e3ff878
title: getSublocation()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-canvas/environmentcontext/apex-canvas-environmentcontext-getsublocation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-environmentcontext-getsublocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1bdd6a15c46e944ee68fad8adc331c909e68bb01f41616c29896a9da2a823e4
products:
  - Salesforce Platform
---

# getSublocation()

Retrieves the display sublocation where the canvas app is being called from.

## Signature

`public String getSublocation()`



## Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

The return value can be one of the following strings:

-   S1MobileCardFullview—The canvas app was called from a mobile card.
-   S1MobileCardPreview—The canvas app was called from a mobile card preview. The user must click the preview to open the app.
-   S1RecordHomePreview—The canvas app was called from a record detail page preview.  The user must click the preview to open the app.
-   S1RecordHomeFullview—The canvas app was called from a page layout.

## Usage

Use this method to obtain the display sublocation for the canvas app. Use only if the primary display location can be displayed on mobile devices.

