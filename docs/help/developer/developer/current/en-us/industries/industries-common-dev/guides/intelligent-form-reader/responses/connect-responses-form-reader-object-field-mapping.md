---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aadd07d86cef746195f1aebfebfe901fc7a847f9700bd900cb085ce230c5708e
title: Form Reader Object Field Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/responses/connect-responses-form-reader-object-field-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-form-reader-object-field-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31f322f2410ebd65cceb721b4f51e51ae86c0107f682b263d22dcab0f81dc83c
products:
  - Industry Solutions
---

# Form Reader Object Field Mapping

Output representation of the mapping between the extracted text values and the specific Salesforce object fields.

| Property Name     | Type    | Description                                                       | Filter Group and Version | Available Version |
| ----------------- | ------- | ----------------------------------------------------------------- | ------------------------ | ----------------- |
| `confidence`      | Double  | Confidence score for the extracted value.                         | Small, 54.0              | 54.0              |
| `pageNumber`      | Integer | Page number of the document corresponding to the ODSR record.     | Small, 55.0              | 55.0              |
| `targetFieldName` | String  | Field name of the target object.                                  | Small, 54.0              | 54.0              |
| `value`           | String  | Value extracted from the form that is filled in the target field. | Small, 54.0              | 54.0              |
