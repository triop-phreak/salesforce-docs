---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d87ab5e4580a80467f272616f3adb4cfa2908b04d011374955129f52a2bd86f
title: Feature Objects Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/responses/connect-responses-feature-objects-result.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-responses-feature-objects-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5783c156d8c056bf8e64b2fee4e846741b871f94d00dfa146f19ad4356d78575
products:
  - Net Zero
---

# Feature Objects Result

Output representation of the fetch feature object request.

## JSON Example


```nolang
{
  "currentPageNumber": 1,
  "currentPageSize": 10,
  "objects": [
    {
      "apiName": "Account",
      "label": "Account"
    },
    {
      "apiName": "Asset",
      "label": "Asset"
    },
    {
      "apiName": "AssetRelationship",
      "label": "Asset Relationship"
    },
    {
      "apiName": "Case",
      "label": "Case"
    },
    {
      "apiName": "Contact",
      "label": "Contact"
    },
    {
      "apiName": "Contract",
      "label": "Contract"
    },
    {
      "apiName": "Event",
      "label": "Event"
    },
    {
      "apiName": "Individual",
      "label": "Individual"
    },
    {
      "apiName": "Lead",
      "label": "Lead"
    }
    . . .
  ],
  "totalAvailableItems": 22
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|Integer|The request response code.|Small, 58.0|58.0|
|`currentPageNumber`|Long|The current page number.|Small, 58.0|58.0|
|`currentPageSize`|Integer|The number of objects in the current page.|Small, 58.0|58.0|
|`message`|String|The request response message.|Small, 58.0|58.0|
|`objects`|[Feature Object](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-responses-feature-object.md)[]|The list of feature objects.|Small, 58.0|58.0|
|`totalAvailableItems`|Long|The number of the total available items in the feature object.|Small, 58.0|58.0|

