---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a3b378cc07ada76c17ee8439a1bac4f939ad60d8ac4ed2990362ca6f642e4ec
title: Member Currency Change
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-member-currency-change.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-member-currency-change.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12a3b65f596d0e2bc251be74a07966d8b66c9f0d84fa3adc9e243fd0d570d831
products:
  - Loyalty Management
---

# Member Currency Change

Output representation of the member currency change.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`changeInEscrowPointsBalance`|Double|The change in escrow points balance.|Small, 54.0|54.0|
|`changeInPointsBalance`|Double|The change in points balance.|Small, 54.0|54.0|
|`currencyName`|String|The name of the member currency.|Small, 54.0|54.0|
|`currencyType`|String|The type of member currency. Possible values are `NonQualifying` or `Qualifying`.|Small, 54.0|54.0|
|`promotionId`|String|The promotion ID for which the member is credited points.|Small, 54.0|54.0|

