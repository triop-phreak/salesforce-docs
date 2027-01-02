---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5fc218b374998c06f1796a5ad5291d25944e294a8f8b5ad26295233655aafb3
title: Amount with Frequency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-amount-with-frequency-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-amount-with-frequency-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32bddc7486f1b4d81d0fcfe141651a2d7fc6065a8a1ab8cf7d89b4f457d7970f
products:
  - Insurance
---

# Amount with Frequency

Output representation of the amount details with frequency.

## JSON Example

This example shows a sample success response.


```nolang

"amountWithFrequency": {
  "annually": 1000.3,
  "monthly": 100.03,
  "quarterly": 300.09
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`annually`|Double|Expected revenue amount that’s calculated annually.|Small, 63.0|63.0|
|`monthly`|Double|Expected revenue amount that’s calculated monthly.|Small, 63.0|63.0|
|`quarterly`|Double|Expected revenue amount that’s calculated quarterly.|Small, 63.0|63.0|

