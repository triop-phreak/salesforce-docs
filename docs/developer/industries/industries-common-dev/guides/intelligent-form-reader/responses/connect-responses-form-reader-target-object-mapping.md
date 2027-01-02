---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afafc067f279e6a8987ec1d81bec17e5e73f4f107cd931c2b1b7b04f67fddc14
title: Form Reader Target Object Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/responses/connect-responses-form-reader-target-object-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-form-reader-target-object-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61e75356e9e95bd0ec44ae480afb461b25a77ae1c1c94f3374fa71b7b94c241d
products:
  - Industry Solutions
---

# Form Reader Target Object Mappings

Output representation of the mappings between the text extracted by the form reader and the Salesforce object.

| Property Name                   | Type                                                                                        | Description                                                                                 | Filter Group and Version | Available Version |
| ------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `formReaderObject​FieldMapping` | [Form Reader Object Field Mapping](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-form-reader-object-field-mapping.md)[] | List of mappings between the extracted text values and the fields of the Salesforce object. | Small, 54.0              | 54.0              |
| `targetObjectName`              | String                                                                                      | Name of the target object to which mappings are done.                                       | Small, 54.0              | 54.0              |
| `targetObject​RecordType`       | String                                                                                      | Developer name of the record type of the target object.                                     | Small, 57.0              | 57.0              |
