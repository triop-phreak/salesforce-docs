---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7bca55cafdb51588f5ab93156a579a9609b74dfb418a7ec9ab64c8015e9709a
title: OCR Template Details (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/resources/form-reader/connect-resources-get-ocr-template-details.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-get-ocr-template-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c61c8084ce4f0b2ceb28de7674d8812dd1d84ff419365b560408114f4fe3d8a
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
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect
/form-reader/ocrTemplates/48tRM00000000YN
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

GET

## Response Body for GET

[Template Detail Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-template-detail-outpu.md)
