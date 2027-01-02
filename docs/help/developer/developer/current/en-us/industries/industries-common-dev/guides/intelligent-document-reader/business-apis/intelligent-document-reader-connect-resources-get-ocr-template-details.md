---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2468de0a1cf83e07257b30483698efea9da8067e15547bbd773f751fe65b5914
title: OCR Template Details (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/intelligent-document-reader-connect-resources-get-ocr-template-details.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-resources-get-ocr-template-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d3d19c03439d36b926b3c6442ded320f813c3a4a41fbfe9ca4f29f651809a94
products:
  - Industry Solutions
---

# OCR Template Details (GET)

Retrieve the details of an active OCR template by the template ID.

## Resource



```nolang
/connect/form-reader/ocrTemplates/${ocrTemplateId}
```

## Example



```nolang
https://YOUR_INSTANCE.SALESFORCE.COM/services/data/vXX.X/connect
/form-reader/ocrTemplates/48tRM00000000YN
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

GET

## Response Body for GET

[Template Detail Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-template-detail-output.md)
