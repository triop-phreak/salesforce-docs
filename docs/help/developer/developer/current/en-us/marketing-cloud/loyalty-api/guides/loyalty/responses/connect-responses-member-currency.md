---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2aa52537ce063794ffd31f499048af593f6dd4fe1f969fe52478f2f2d27c2157
title: Member Currency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-member-currency.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-member-currency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8cea26dc24d988258d7236c34ed37afe586cd7af3bc1f01861c20541642d6fe9
products:
  - Loyalty Management
---

# Member Currency

Output representation of the member currency details.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`currencyName`|String|The name of the member currency.|Small, 54.0|54.0|
|`currencyType`|String|The type of member currency. Possible values are `NonQualifying` or `Qualifying`.|Small, 54.0|54.0|
|`escrowPointsBalance`|Double|The number of points the member has in escrow for a currency.|Small, 54.0|54.0|
|`pointsBalance`|Double|The member's points balance for a currency.|Small, 54.0|54.0|

