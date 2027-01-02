---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8dfd97a8978626e705587e298e108fa0f8dce3d1e2859a1c142513e14df37c35
title: OCR Target Object Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/responses/connect-responses-ocr-target-object-fiel.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-ocr-target-object-fiel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b941a7df6f4b1f1704020c7c6d82e7da182cd6f1b16be91495f14636d79c05b8
products:
  - Industry Solutions
---

# OCR Target Object Field

Output representation of the OCR target object field.

| Property Name               | Type   | Description                                                                                                                                                                                           | Filter Group and Version | Available Version |
| --------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `targetObject`              | String | Name of the target object to which information from a form is mapped.                                                                                                                                 | Small, 55.0              | 55.0              |
| `targetObjectField`         | String | Name of the target object field to which value of a field from a form is mapped.                                                                                                                      | Small, 55.0              | 55.0              |
| `target​Object​Record​Type` | String | Specifies the developer name of the record type.<br>Note: To avoid potential issues with a template, don’t deactivate, delete, or rename a record type if the record type is associated in a mapping. | Small, 56.0              | 56.0              |
