---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee4a91351c00fe2b7540e3748d5b6b941d5c4b3177468c02250c1fe730b98427
title: Loyalty View Transaction Journal History Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/requests/connect-requests-loyalty-view-t-j-history-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-loyalty-view-t-j-history-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 771ec744939e3d07c86b6920ca72a04e420addb4819116e6ff9ccd1a8401e979
products:
  - Loyalty Management
---

# Loyalty View Transaction Journal History Input

Input representation for getting the transaction journal records of a loyalty member.

## JSON example


```nolang
{
   "membershipNumber":"doc_member1",
   "journalType":"Accrual",
   "journalSubType":"Social",
   "periodStartDate":"2022-01-27T00:00:00Z",
   "periodEndDate":"2022-11-27T00:00:00Z"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`journalSubType`|String|The subtype of the transaction journal record.|Optional|56.0|
|`journalType`|String|The type of the transaction journal. Possible values include Accrual or Redemption.|Required|56.0|
|`membershipNumber`|String|The membership number of the loyalty program member.|Required|56.0|
|`periodEndDate`|String|Retrieve transaction journals until this date.|Optional|56.0|
|`periodStartDate`|String|Retrieve transaction journals starting on this date.|Required|56.0|

