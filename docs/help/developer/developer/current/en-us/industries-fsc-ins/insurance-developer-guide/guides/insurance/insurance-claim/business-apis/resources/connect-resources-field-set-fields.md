---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98b9917aeb85afe76a01aeab35b24dbf636ddd03d8b35880c3dff6fff0519be7
title: Field Set Fields (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-field-set-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-field-set-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 719b81cc01b58a5a40b40e2cfda252e488ca8007c45c657bcfee463508ea4ef1
products:
  - Insurance
---

# Field Set Fields (GET)

Get the fields of a field set by the field set ID and object name.

## Resource

`{objectName}` and `{fieldSetId}` are placeholders.


```nolang
/connect/fieldset/{objectName}/{fieldSetId}/fields
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/fieldset/ClaimCoveragePaymentDetail/0182819gvahBghvdh/fields
```

## Available Version

65.0

## HTTP Methods

GET

## Path Parameter for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`fieldSetId`|String|ID of the field set to get the associated fields for.|Required|65.0|
|`objectName`|String|API name of the object to get the associated fields for.|Required|65.0|

## Response Body for GET

[Field Set Fields](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-field-set-fields.md)

