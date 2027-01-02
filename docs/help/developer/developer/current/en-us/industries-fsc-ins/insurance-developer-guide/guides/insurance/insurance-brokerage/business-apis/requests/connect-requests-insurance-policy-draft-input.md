---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9006f3d13395aa2a994e42e02c2f9d56cacab9d0ebc85f7ad8f0ee57f9b6225
title: Insurance Policy Draft Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/requests/connect-requests-insurance-policy-draft-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-policy-draft-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97500c0230413e52993e9d8cc58d9c790cee80fbc34740398968af274e0d7535
products:
  - Insurance
---

# Insurance Policy Draft Input

Send the field value map of insurance policy fields to create a draft endorsement for the specified policy.

## JSON Example


```nolang
"fieldValueMap": {
    "EffectiveFromDate": "2026-06-01"
  }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fieldValueMap`|Object|JSON object that contains key-value pairs to store details of insurance policy. The key must be the API name and is case sensitive.|Required|67.0|

