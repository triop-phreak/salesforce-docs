---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a48d0428233c5d141dd17dae6455ebd950364875835d418243651a287d9b7a80
title: Refund
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/responses/connect-responses-refund-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-refund-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f42045ec98ddb3853f61a728b2417b095ba7accc20935ef8582b23e34b241bb
products:
  - Insurance
---

# Refund

Output representation of refund details.

## JSON Example


```nolang
refund": {
    "fee": 15.71,
    "premium": 31.42,
    "tax": 15.71
  }
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`fee`|Double|Refund fee amount after cancellation.|Small, 63.0|63.0|
|`premium`|Double|Refund premium amount after cancellation.|Small, 63.0|63.0|
|`tax`|Double|Refund tax amount after cancellation.|Small, 63.0|63.0|

