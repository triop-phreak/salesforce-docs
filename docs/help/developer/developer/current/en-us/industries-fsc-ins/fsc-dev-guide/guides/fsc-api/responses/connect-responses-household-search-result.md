---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68b96e309c33967a769730fdf99ce353b191c8e50f598eb1b0f6b893d51c58e2
title: Household Search Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-household-search-result.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-household-search-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb2c53aeb698d25f79537d2718cf4fc693b2696c9243c217cff6b8a311650961
products:
  - Financial Services
---

# Household Search Result

Output representation of a single household matched by name, with just enough detail to distinguish households that share the same name.

## JSON Example


```nolang
{
  "householdId": "001xx000003DABC",
  "name": "Smith Household",
  "primaryMemberName": "John Smith",
  "primaryMemberContactId": "003xx000004XYZ",
  "billingCity": "San Francisco",
  "billingState": "CA"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`billingCity`|String|Billing city of the household account. Use this to distinguish between matching households when primary member details are absent.|Big, 68.0|68.0|
|`billingState`|String|Billing state or province of the household account. Use this to distinguish between matching households when primary member details are absent.|Big, 68.0|68.0|
|`householdId`|String|ID of the household account. Use this value with the GET Households API to get the full details of the household.|Big, 68.0|68.0|
|`name`|String|Display name of the household account.|Big, 68.0|68.0|
|`primaryMemberContactId`|String|ID of the contact associated with the household's primary member. Shows `null` if the household has no primary member.|Big, 68.0|68.0|
|`primaryMemberName`|String|Name of the primary member of the household. Shows `null` if the household has no primary member.|Big, 68.0|68.0|

