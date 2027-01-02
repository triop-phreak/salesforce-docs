---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c31cfea4a2413b67b68499e20ecb9216f37f9d074a7c2a774a47d8176c423908
title: Referral Assignment Rules Expression Set Save
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-assignment-expression-set-save.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-assignment-expression-set-save.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23a366f9b50b4f62699e9102b71c981ac649a7dd5d02eb91b08143cbf408eb32
products:
  - Financial Services
---

# Referral Assignment Rules Expression Set Save

Output representation that's returned after validating and saving the expression set for referral assignment rules.

## JSON Example


```nolang
{
  "errorMessage": null,
  "isSuccessful": true
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorMessage`|String|When `isSuccessful` is `false`, a user-facing explanation of why the expression set ID isn’t valid. This value is null when the save succeeds.|Big, 68.0|68.0|
|`isSuccessful`|Boolean|Indicates whether the expression set ID passed validation and was saved (`true`) or not (`false`).|Big, 68.0|68.0|
