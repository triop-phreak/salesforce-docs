---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5bf478e6ea44627af8bd735d592ab79f23f742dfda8b091865ce486649dcb43
title: Member Points Balance Change
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-member-points-balance-change.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-member-points-balance-change.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fe1770ef7432fde0306a4cd30721ed1fcfc9c690cebbd69cedaa8b3ca180c9c
products:
  - Loyalty Management
---

# Member Points Balance Change

Output representation of the points balance change for a member.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`changeInMemberCurrencies`|[Member Currency Change](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-member-currency-change.md)[]|List of points balance changes for the member's currencies based on the transaction journal and promotions.|Small, 54.0|54.0|
|`memberShipNumber`|String|The membership number of the loyalty program member who is associated with the transaction journal that's created.|Small, 54.0|54.0|

