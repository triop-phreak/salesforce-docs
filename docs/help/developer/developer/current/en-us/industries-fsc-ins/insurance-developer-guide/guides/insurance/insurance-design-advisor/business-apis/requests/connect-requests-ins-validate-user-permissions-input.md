---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b93405455aa91ae7fe8f2655654424fbb7faff7936957deebf3feca4b9f225cc
title: Insurance Validate User Permissions Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/requests/connect-requests-ins-validate-user-permissions-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-validate-user-permissions-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d19c62b569021d6b3515b77d2eca8f404714157f0e004d4a92a263dff0c7e726
products:
  - Insurance
---

# Insurance Validate User Permissions Input

Input representation that specifies the insurance operation and optional user ID for a permissions check.

## JSON Example


```nolang
{
  "targetOperation": "createPolicy",
  "userId": "005xx000001X7roAAC"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`targetOperation`|String|Insurance operation to validate against the user’s permission. Valid values are: `executeQuote`, `browseCatalog`, `createQuote`, `rateProduct`, `createPolicy`, `endorsePolicy`, `cancelPolicy`, `reinstatePolicy`, `createSurcharge`, `createUnderwritingRules`, and `createClause`. Unknown or blank values return an invalid result with the list of supported identifiers.|Required|68.0|
|`userId`|String|ID of the user to check the permission for. If not specified, the API validates permission for the current user.|Optional|68.0|

