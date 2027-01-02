---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2cee9b7d2b016adc562cbc691810fff5174aba20c10267d407e7ed42deff3f7
title: Price Comparison Summary Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-price-comparison-summary.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-price-comparison-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7aeb6ff782d06be416bf82d092c65e383f6399f02667abc585e17e5d138e2d05
products:
  - Insurance
---

# Price Comparison Summary Details

Output representation of the counts of the membership events in the group census that contribute to the price change, such as hires, endorsements, and terminations. Use these counts to explain why the price moved between the previous and the current amounts.

## JSON Example


```nolang
{
  "endorse": 10,
  "enrollment": 0,
  "hire": 20,
  "terminate": 10
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`endorse`|Integer|Number of members whose coverage is endorsed, or changed mid-term, in the group census.|Small, 68.0|68.0|
|`enrollment`|Integer|Number of members who are enrolled in the group census.|Small, 68.0|68.0|
|`hire`|Integer|Number of members who are added to the group census as new hires.|Small, 68.0|68.0|
|`terminate`|Integer|Number of members whose coverage is terminated in the group census.|Small, 68.0|68.0|

