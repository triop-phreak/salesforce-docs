---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9cd0d963b06c5163a9da051ab5ceca48256c50626073ea286009096bf88ddfe
title: Price Comparison Currency Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-price-comparison-currency.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-price-comparison-currency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dda81b8b17f4d7c2b508437a33a3becfb0ec6bb77d02a4c5618149aec8afe5f9
products:
  - Insurance
---

# Price Comparison Currency Details

Output representation of the details of the currency that all amounts in a price comparison are expressed in. Use these details to format the previous and current amounts for display.

## JSON Example


```nolang
{
  "locale": "en_US",
  "name": "USD",
  "symbol": "$"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`locale`|String|Locale to use when you format the amounts, such as `en_US`.|Small, 68.0|68.0|
|`name`|String|ISO code of the currency, such as `USD`.|Small, 68.0|68.0|
|`symbol`|String|Symbol of the currency, such as `$`.|Small, 68.0|68.0|

