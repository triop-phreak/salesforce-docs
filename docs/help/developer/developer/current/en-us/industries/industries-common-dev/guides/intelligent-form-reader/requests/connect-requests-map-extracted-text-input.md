---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4143b72d13544dc57a888c8c87941fece3b5d59a7f1167bdf793db373a1330bc
title: Map Extracted Text Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/requests/connect-requests-map-extracted-text-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-map-extracted-text-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b50f25c48e03d2970a6a21306b4dc1c2c37fa9a339b2ee4623b18cbfcaa7aca0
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
| `scanResultId` | String  | The ID of the OCR document scan result. The scan result contains the contents of a document after optical character recognition (OCR) processing.                                                 | Required             | 54.0              |
| `templateId`   | String  | The ID of the OCR template. This represents the details of the mapping between a document and a Salesforce object using Intelligent Form Reader.                                                  | Required             | 54.0              |
