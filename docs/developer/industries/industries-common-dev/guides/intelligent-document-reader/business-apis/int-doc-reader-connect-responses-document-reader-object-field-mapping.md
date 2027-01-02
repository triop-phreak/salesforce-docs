---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6526339e711e0b3bd330964795695c9334e80a623dab2397bb08dc191c17b135
title: Form Reader Object Field Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/int-doc-reader-connect-responses-document-reader-object-field-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/int-doc-reader-connect-responses-document-reader-object-field-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73645dfa8efa62d5cc6a4d1a9c79e32e2c5644ae7ba2b0619b13c29455f7df87
products:
  - Industry Solutions
---

# Form Reader Object Field Mapping

Output representation of the mapping between the extracted text values and the specific Salesforce object fields.

| Property Name     | Type    | Description                                                       | Filter Group and Version | Available Version |
| ----------------- | ------- | ----------------------------------------------------------------- | ------------------------ | ----------------- |
| `confidence`      | Double  | Confidence score for the extracted value.                         | Small, 55.0              | 55.0              |
| `pageNumber`      | Integer | Page number of the document corresponding to the ODSR record.     | Small, 55.0              | 55.0              |
| `targetFieldName` | String  | Field name of the target object.                                  | Small, 55.0              | 55.0              |
| `value`           | String  | Value extracted from the form that is filled in the target field. | Small, 55.0              | 55.0              |
