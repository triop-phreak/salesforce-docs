---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2601f7777957c70dcb2ffd046964ea4902ebc98df45ec746688c297145401016
title: Field Set Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-field-set-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-field-set-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f28b3abee775a83eb05915acf40c3ed2513156a1488b41e62b9d7441cee68ee
products:
  - Insurance
---

# Field Set Fields

Output representation of the collection of fields that are associated with a specific field set.

## JSON Example

This is a sample success response.


```nolang
{
    "fields": [
        {
            "apiName": "Field1",
            "label": "Field 1"
        }
    ],
    "fieldSetId": "0182819gvahBghvdh",
    "objectName": "ClaimCoveragePaymentDetail"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`fields`|[Field Set Field Details[]](connect-responses-field-set-field.md)|List of fields within the specified field set ID.|Small, 65.0|65.0|
|`fieldSetId`|String|ID of the field set whose associated fields are retrieved.|Small, 65.0|65.0|
|`objectName`|String|API name of the object whose associated fields are retrieved.|Small, 65.0|65.0|

