---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0ddd36bb4e5eed6c6ebdbfd2b18c9eda916e13a196e0015325cb2548ea04d9c
title: OCR Target Object Field Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/int-doc-reader-connect-responses-ocr-target-object-field-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/int-doc-reader-connect-responses-ocr-target-object-field-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02bf1fd4f84f89eff15b541f3ca0bebe0e83089e68f6653854d917e87d77fbc5
products:
  - Industry Solutions
---

# OCR Target Object Field Mapping

Output representation of the OCR target object field mapping.

| Property Name           | Type                                                                                                  | Description                                                                                      | Filter Group and Version | Available Version |
| ----------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `documentField`         | [Document Field](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-document-field.md)                     | Details of the field in a form whose value is extracted and mapped to a Salesforce object field. | Small, 55.0              | 55.0              |
| `ocrTargetObjectFields` | [OCR Target Object Field](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-ocr-target-object-field.md)[] | List of OCR target object fields in the OCR template.                                            | Small, 55.0              | 55.0              |
