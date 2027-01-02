---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a3850c23b4727ba9a9da5c964742e8f693f7142b9b35ba783952d01c204248e
title: Cancel Policy Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/requests/connect-requests-cancel-policy-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-cancel-policy-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7d90d1647a0e0fc037218130b5a5c5c7e0e7095f6cf64441300cd2662902a43
products:
  - Insurance
---

# Cancel Policy Input

Input Representation of cancel policy details.

## JSON Example


```nolang
{
   "effectiveDate": "2024-09-08",
   "transactionRecord":{
      "name" : "Cancel Transaction"
   }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`effectiveDate`|String|Date on which the cancellation of the policy goes into effect.|Required|63.0|
|`transactionRecord`|[Insurance Policy Transaction Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-policy-transaction-input.md)[]|The JSON structure that overrides the transaction information.|Optional|63.0|

