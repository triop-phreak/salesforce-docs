---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8db668899ed6b559e07a306e84612de8a0c76db372961cc2d41334093a77a06
title: Map Extracted Text Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/intelligent-document-reader-connect-requests-map-extracted-text-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-requests-map-extracted-text-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 988b771b7a24fd059d64e037b23c330acfec57ee3be51a402ea7da845b42b110
products:
  - Industry Solutions
---

# Map Extracted Text Input

Input representation of the OCR document scan result and template that are required for mapping.

## JSON Example



```nolang

{
   "scanResultId" : "0ixS7000000001TIAQ",
   "templateId" : "48tS70000004C9DIAU"
}
```

## Properties

| Name           | Type    | Description                                                                                                                                                                                       | Required or Optional | Available Version |
| -------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| isExactMatch   | Boolean | Indicates whether the mapping between values and target field must be returned only when the key matches in both the document and template (`true`) or not (`false`).<br>Default value is `true`. | Optional             | 55.0              |
| `scanResultId` | String  | The ID of the OCR document scan result. The scan result contains the contents of a document after optical character recognition (OCR) processing.                                                 | Required             | 55.0              |
| `templateId`   | String  | The ID of the OCR template. This represents the details of the mapping between a document and a Salesforce object using Intelligent Document Reader.                                              | Required             | 55.0              |
