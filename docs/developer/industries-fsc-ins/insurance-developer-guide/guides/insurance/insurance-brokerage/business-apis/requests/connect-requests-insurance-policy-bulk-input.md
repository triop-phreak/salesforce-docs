---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8001f0f1519a8a3f0bdbb411c812245fd22f631c895c02c2d5e9a7dc725cbeb4
title: Insurance Policy Bulk Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/requests/connect-requests-insurance-policy-bulk-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-policy-bulk-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc6c66724c0af75877ab924bb1d5e1ed07dfcfd0bba8a14539d41dd94e5bf466
products:
  - Insurance
---

# Insurance Policy Bulk Input

Input representation for bulk policy operations. Specify the list of insurance policy IDs and field value map of insurance policy fields for bulk operations.

## JSON Example


```nolang
{
  "insurancePolicyIds": ["0IFxx0000004C1PGAU", "0IFxx0000004C1QGAU"],
  "fieldValueMap": {
    "EffectiveFromDate": "2026-06-01"
  }
}

```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fieldValueMap`|Object|JSON object that contains key-value pairs to store details of insurance policy. The key must be the API name and is case sensitive.|Required|64.0|
|`insurancePolicyIds`|Object|List of insurance policy IDs to perform bulk operations.|Required|64.0|

