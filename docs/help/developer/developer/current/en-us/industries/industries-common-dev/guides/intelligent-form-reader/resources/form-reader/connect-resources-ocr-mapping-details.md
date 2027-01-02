---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74b16ba61fb8a8248fb1b51f120a5f089c843b474cb78dc58f8c63f0f561f254
title: OCR Fields Mapping (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/resources/form-reader/connect-resources-ocr-mapping-details.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-ocr-mapping-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb53811585999162f7ea652e1ff871d76b0fddee9fb67d711b419e9e74c3596e
products:
  - Industry Solutions
---

# OCR Fields Mapping (GET)

Retrieve mapping between the values of the keys extracted from the document with respect to an OCR template.

## Resource



```nolang
/connect/form-reader/contentDocuments/${contentDocumentId}/ocrTemplates/${ocrTemplateId}/targetObjectFieldMappings
```

The {contentDocumentId} parameter is the ID of the content document.

## Example



```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect/form-reader/
contentDocuments/069RM0000001ex5YAA/ocrTemplates/48tRM0000004Ck9YAE/targetObjectFieldMappings
```

{yourInstance} is the domain name of your Salesforce instance.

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

[Form Reader Map Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-form-reader-map-outpu.md)
