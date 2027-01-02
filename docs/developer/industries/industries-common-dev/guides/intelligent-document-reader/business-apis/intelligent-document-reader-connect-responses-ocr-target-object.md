---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd6884384ccb6d0b876c20363096dfd3b4a98a9ecc9c0962b681b850b7062458
title: OCR Target Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/intelligent-document-reader-connect-responses-ocr-target-object.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-ocr-target-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4097fbf86aaef1fbeae7925d49e2760442e62210cdaa35bfb50598de3b7b6905
products:
  - Industry Solutions
---

# OCR Target Object

Output representation of the OCR target object.

| Property Name               | Type   | Description                                                                                                                                                                                           | Filter Group and Version | Available Version |
| --------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `ocrTargetObjectId`         | String | ID of the target object.                                                                                                                                                                              | Small, 55.0              | 55.0              |
| `targetObject`              | String | Name of the target object to which information from a form is mapped.                                                                                                                                 | Small, 55.0              | 55.0              |
| `target​Object​Record​Type` | String | Specifies the developer name of the record type.<br>Note: To avoid potential issues with a template, don’t deactivate, delete, or rename a record type if the record type is associated in a mapping. | Small, 56.0              | 56.0              |
