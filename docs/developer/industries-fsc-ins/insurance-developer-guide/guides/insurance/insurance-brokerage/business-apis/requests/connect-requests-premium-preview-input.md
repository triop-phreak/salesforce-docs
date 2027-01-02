---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b312bf065146c81a1b8c0a7409c1621ecf273f2ff5185d676d618acecda3b5ef
title: Premium Preview Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/requests/connect-requests-premium-preview-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-premium-preview-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4eec197d760b972584a56b53b819c6027a090c54d5dc51a757cf9e2e8a344bc0
products:
  - Insurance
---

# Premium Preview Input

Input representation of the policy-hierarchy nodes to include in a draft-state premium preview. Omit or leave empty to return only the policy-level (root) rolled-up amounts.

## JSON Example


```nolang
{
  "references": {
    "references": [
      {
        "recordId": "0cYxx00000000ODEAY"
      },
      {
        "recordId": "0cYxx00000000MbEAI"
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`references`|[Premium Preview Reference Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-premium-preview-reference.md)[]|List of hierarchy-node references to compute. If omitted or empty, the API returns only the root policy level amounts. Supports up to 2000 node references. Results are returned in the same order as this list.|Optional|68.0|

