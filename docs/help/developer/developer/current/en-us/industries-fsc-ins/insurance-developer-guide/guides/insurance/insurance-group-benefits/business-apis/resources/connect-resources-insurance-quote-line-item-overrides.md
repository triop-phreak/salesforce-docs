---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c85d7c8d127061fd23b1d1ba7e3d33c5f4eab887e984d2842b5262f7dcd5f4f0
title: Member Benefits Configuration Override (POST, DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-insurance-quote-line-item-overrides.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-quote-line-item-overrides.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a023bcbd466bd0ac4ea27df5d6acff6e3fe47febdfa3483db315136b3533e139
products:
  - Insurance
---

# Member Benefits Configuration Override (POST, DELETE)

Apply, clone, or revert member-level plan and attribute overrides based on member configuration for quote line items corresponding to root products and coverages. Use POST to upsert overrides or to clone them from a source member to one or more target members. Use DELETE to revert overrides for a member.

## Resource

`{rootQliId}` is a placeholder.


```nolang
/connect/insurance/quote-line-items/{rootQliId}/overrides
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/quote-line-items/0QLxx0000004CtoCAE/overrides
```

## Available Version

68.0

## HTTP Methods

POST, DELETE

## Path Parameter for POST and DELETE

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`rootQliId`|String|ID of the root quote line item that the member overrides apply to.|Required|68.0|

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`action`|String|Override action to perform. Specify `clone` to copy overrides from `sourceMemberId` to the members listed in `targetMemberIds`. If not specified, the API upserts the overrides in the request body.|Optional|68.0|
|`sourceMemberId`|String|ID of the group census member whose override configuration is cloned when `action` is `clone`.|Optional|68.0|

## Request Body for POST


[Member Overrides Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-member-overrides-input.md)

## Response Body for POST

[Member Overrides Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-member-overrides.md)

## Request Parameters for DELETE

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`memberId`|String|ID of the group census member whose overrides are reverted on the root quote line item.|Required|68.0|

## Response Body for DELETE

[Member Overrides Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-member-overrides.md)

