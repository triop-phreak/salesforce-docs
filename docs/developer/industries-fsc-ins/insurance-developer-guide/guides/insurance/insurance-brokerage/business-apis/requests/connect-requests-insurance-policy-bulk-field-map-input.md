---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa0c49b79f656725e57bab924ec9b10db7cad985221909a210b62af5c8739fb9
title: Insurance Policy Bulk Field Map Input Representation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/requests/connect-requests-insurance-policy-bulk-field-map-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-policy-bulk-field-map-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c69fc0c4fd488299bc437ac8391f7b3b61d4ca105d5b55c597ebd5980f4bdbce
products:
  - Insurance
---

# Insurance Policy Bulk Field Map Input Representation

Input representation for Insurance Policy Bulk lifecycle process APIs with per-policy field value maps.

## JSON Example


```nolang
{
  "policies": [
    {
      "policyId": "0YTxx00000000mPGAQ",
      "fieldValueMap": {
        "reinstatementDate": "2026-01-15"
      }
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`policies`|Object|List of insurance policies with their field value maps.|Required|67.0|

