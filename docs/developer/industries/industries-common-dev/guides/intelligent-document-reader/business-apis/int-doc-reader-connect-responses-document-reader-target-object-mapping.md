---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b24d8867bd2c1c8b6e6b1e539fc2789a508f3970c17f59a40444f0de3eb13392
title: Form Reader Target Object Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/int-doc-reader-connect-responses-document-reader-target-object-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/int-doc-reader-connect-responses-document-reader-target-object-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00b5c0075ea5d1c72465ce8c10497467d5b5a049cafebf38914251d255d5b503
products:
  - Industry Solutions
---

# Form Reader Target Object Mappings

Output representation of the mappings between the text extracted by the document reader and the Salesforce object.

| Property Name                   | Type                                                                                                           | Description                                                                                 | Filter Group and Version | Available Version |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `formReaderObject​FieldMapping` | [Form Reader Object Field Mapping](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/int-doc-reader-connect-responses-document-reader-object-field-mapping.md)[] | List of mappings between the extracted text values and the fields of the Salesforce object. | Small, 55.0              | 55.0              |
| `targetObjectName`              | String                                                                                                         | Name of the target object to which mappings are done.                                       | Small, 55.0              | 55.0              |
| `targetObject​RecordType`       | String                                                                                                         | Developer name of the record type of the target object.                                     | Small, 57.0              | 57.0              |
