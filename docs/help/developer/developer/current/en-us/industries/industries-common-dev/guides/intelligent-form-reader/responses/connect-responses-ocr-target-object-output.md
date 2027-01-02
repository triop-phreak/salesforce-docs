---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9613ba0aa98fa5a25ec0cda2b2e396d2767a48fd447605c7d15010c046d1244c
title: OCR Target Object Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/responses/connect-responses-ocr-target-object-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-ocr-target-object-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09d09f171e6878b67f9c74033f01e3427b3d519c021fb2692f472f605d8c699a
products:
  - Industry Solutions
---

# OCR Target Object Output

Output representation of the OCR target object.

| Property Name               | Type   | Description                                                                                                                                                                                           | Filter Group and Version | Available Version |
| --------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `ocrTargetObjectId`         | String | ID of the target object.                                                                                                                                                                              | Small, 55.0              | 55.0              |
| `targetObject`              | String | Name of the target object to which information from a form is mapped.                                                                                                                                 | Big, 55.0                | 55.0              |
| `target​Object​Record​Type` | String | Specifies the developer name of the record type.<br>Note: To avoid potential issues with a template, don’t deactivate, delete, or rename a record type if the record type is associated in a mapping. | Small, 56.0              | 56.0              |
