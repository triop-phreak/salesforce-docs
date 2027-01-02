---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 695636091ceb937e5ea9125b1b26ce62f1737af61649caa70aae1b9e505c7cdd
title: Insurance Member Plans (POST, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-insurance-member-plans-management.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-member-plans-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fceba1aaf51d2d641079528d337e9765b1d6f53f813fe44ebe61477622764382
products:
  - Insurance
---

# Insurance Member Plans (POST, PATCH)

Create and update insurance plans for a group census member.

## Resource

`{memberId}` is a placeholder.


```nolang
/connect/insurance/census-management/group-census-members/{memberId}/plans
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/census-management/group-census-members/0r6RM0000000h1pYAA/plans
```

## Available Version

65.0

## HTTP Methods

POST, PATCH

## Path Parameter for POST and PATCH

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`memberId`|String|ID of the group census member for whom insurance plans must be created or updated.|Required|65.0|

## Request Body for POST


[Insurance Add Member Plans Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-add-member-plans-input.md)

## Response Body for POST

[Insurance Add Member Plans](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-add-member-plans-output.md)

## Request Body for PATCH


[Insurance Update Member Plans Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-update-member-plans-input.md)

## Response Body for PATCH

[Insurance Update Member Plans](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-update-member-plans-output.md)

