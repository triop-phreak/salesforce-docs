---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17413a7d7379bc607a90782859da507c10644325020db91c948b446ad3518cee
title: Premium Preview Amounts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-premium-preview-amounts.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-premium-preview-amounts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: adab951d7109abd5c9880279be629f1d45cad0bf0361ab19e10c771d63bddfdd
products:
  - Insurance
---

# Premium Preview Amounts

Contains the ten rolled-up Standard and Term premium amount fields returned for a single policy-hierarchy node during a draft-state premium preview.

## JSON Example


```nolang
{
  "standardPremium": 2164,
  "standardFee": 25,
  "standardTax": 15,
  "standardCommission": 0,
  "totalStandard": 2204,
  "termPremium": 2164,
  "termFee": 25,
  "termTax": 15,
  "termCommission": 0,
  "totalTerm": 2204
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`standardCommission`|Double|Standard commission amount rolled up for the hierarchy node. The value is computed by summing the node’s children (or the node’s own entered amount for a leaf coverage).|Small, 68.0|68.0|
|`standardFee`|Double|Standard fee amount rolled up for the hierarchy node.|Small, 68.0|68.0|
|`standardPremium`|Double|Standard (typically annualized) premium amount rolled up for the hierarchy node.|Small, 68.0|68.0|
|`standardTax`|Double|Standard tax amount rolled up for the hierarchy node.|Small, 68.0|68.0|
|`termCommission`|Double|Term commission amount rolled up for the hierarchy node after day-based proration across the policy term.|Small, 68.0|68.0|
|`termFee`|Double|Term fee amount rolled up for the hierarchy node after day-based proration.|Small, 68.0|68.0|
|`termPremium`|Double|Term premium amount rolled up for the hierarchy node after day-based proration.|Small, 68.0|68.0|
|`termTax`|Double|Term tax amount rolled up for the hierarchy node after day-based proration.|Small, 68.0|68.0|
|`totalStandard`|Double|Total standard amount for the node, calculated as standard premium plus standard tax plus standard fee. For surcharge nodes, only this field and `totalTerm` are populated; the component fields are null.|Small, 68.0|68.0|
|`totalTerm`|Double|Total term amount for the node, calculated as term premium plus term tax plus term fee. For surcharge nodes, only this field and `totalStandard` are populated; the component fields are null.|Small, 68.0|68.0|

