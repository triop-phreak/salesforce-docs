---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 348d1d918b7a2680c886ff305ed2217053be1e431a36982f165568ab343469bd
title: Field Sets Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/responses/connect-responses-field-sets-output.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-field-sets-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4419f31f3df9b9ae5eedc50d2a80e2ff0927bc12d0e21fb6d940937513607eaf
products:
  - Nonprofit
---

# Field Sets Output

Output representation of field sets of a benefit disbursement object.

## JSON Example



```nolang
{
  "fieldSets": [
    {
      "description": "FS1",
      "fieldSetApiName": "FS1_API",
      "fieldSetName": "FS1"
    },
    {
      "description": "FS2",
      "fieldSetApiName": "FS2_API",
      "fieldSetName": "FS2"
    },
    {
      "description": "FS3",
      "fieldSetApiName": "FS3_API",
      "fieldSetName": "FS3"
    }
  ],
  "objectName": "BenefitDisbursement"
}
```

## Properties

| Property Name | Type                                                        | Description                                                                    | Filter Group and Version | Available Version |
| ------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `fieldSets`   | [Field Set Output](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-field-set-output.md)[] | List of field sets of the benefit disbursement object.                         | Small, 59.0              | 59.0              |
| `objectName`  | String                                                      | Name of the benefit disbursement object whose field sets you want to retrieve. | Small, 59.0              | 59.0              |
