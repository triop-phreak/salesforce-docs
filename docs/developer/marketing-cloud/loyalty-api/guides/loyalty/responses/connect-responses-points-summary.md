---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecd0face4eef760cb4e154edea260d7a67a528e7fd8bfb9948c05da7e03bade0
title: Points Summary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-points-summary.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-points-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 162e1f4288722893ab84079e4267177f64bd99b1efce5e80d6ed156513eed7f5
products:
  - Loyalty Management
---

# Points Summary

Output representation of the point summary.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`changeInEscrowPoints​Balance`|Double|The change in the escrow points balance of the loyalty program member associated with the transaction journal.|Small, 55.0|55.0|
|`changeInPointsBalance`|Double|The change in the points balance of the loyalty program member associated with the transaction journal.|Small, 55.0|55.0|
|`loyaltyProgramCurrency​Name`|String|The name of the loyalty program currency for which points are debited from or credited to the loyalty program member associated with the transaction journal.|Small, 55.0|55.0|
|`loyaltyProgramCurrency​Type`|CurrencyType|The type of the loyalty program currency. Valid values are `NonQualifying` or `Qualifying`.|Small, 55.0|55.0|

