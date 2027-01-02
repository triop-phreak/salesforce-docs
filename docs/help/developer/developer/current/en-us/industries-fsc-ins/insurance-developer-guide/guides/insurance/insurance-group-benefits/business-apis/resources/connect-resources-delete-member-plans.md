---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ebb2ffa4392df94461a7563e58fe211050acba0b6c90079b5550ab7176032a4
title: Insurance Member Plans Delete (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-delete-member-plans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-delete-member-plans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b77996e9e1ad5b750eb613d0f023b1dd6168f2a3a8555f4d8d003eca11c8766
products:
  - Insurance
---

# Insurance Member Plans Delete (POST)

Delete specified plans for a group census member.

## Resource

`{memberId}` is a placeholder.


```nolang
/connect/insurance/census-management/group-census-members/{memberId}/plans/action/delete
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/census-management/group-census-members/0r6RM0000000h1pYAA/plans/action/delete
```

## Available Version

65.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`memberId`|String|ID of the group census member for whom insurance plans must be deleted.|Required|65.0|

## Request Body for POST


[Delete Member Plans Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-delete-member-plans-input.md)

## Response Body for POST

[Delete Member Plans](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-delete-member-plans-output.md)

