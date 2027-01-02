---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3b3b598b7f477aff4c9fa788e73ccda93b0f28be24bf8185102fb4441805afe
title: OCR Fields Mapping (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/intelligent-document-reader-connect-resources-ocr-mapping-details.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-resources-ocr-mapping-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d154e670e23c8d8071adcb949a5c399bbe70285a3afff03a1e0a2da860dae25d
products:
  - Industry Solutions
---

# OCR Fields Mapping (GET)

Retrieve mapping between the values of the keys extracted from the document with respect to an OCR template.

## Resource



```nolang
/connect/form-reader/contentDocuments/${contentDocumentId}/ocrTemplates/${ocrTemplateId}/targetObjectFieldMappings
```

## Example



```nolang
https://YOUR_INSTANCE.SALESFORCE.COM/services/data/vXX.X/connect/form-reader/
contentDocuments/069RM0000001ex5YAA/ocrTemplates/48tRM0000004Ck9YAE/targetObjectFieldMappings
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name | Type    | Description                                                                                                                                 | Required or Optional | Available Version |
| -------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `isExactMatch` | Boolean | Indicates whether the mapping between values and target field must be returned only when the key matches in both the document and template. | Optional             | 55.0              |

## Response Body for GET

[Form Reader Map Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-document-reader-map-output.md)
