---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00ea421d4742c5c28ac076d3b8dfeca820d1cd70f95e826db9c0504c0a991adc
title: Member Points Balance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-member-points-balance.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-member-points-balance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c96001261036171a4114a85e6e210ad7f86cc68a1eb2f374d9831d8d38bc34d7
products:
  - Loyalty Management
---

# Member Points Balance

Output representation of the member currency result.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`memberCurrencies`|[Member Currency](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-member-currency.md)[]|List of currencies associated with the loyalty program member.|Small, 54.0|54.0|
|`memberShipNumber`|String|The membership number of the loyalty program member who is associated with the transaction journal that's created.|Small, 54.0|54.0|

