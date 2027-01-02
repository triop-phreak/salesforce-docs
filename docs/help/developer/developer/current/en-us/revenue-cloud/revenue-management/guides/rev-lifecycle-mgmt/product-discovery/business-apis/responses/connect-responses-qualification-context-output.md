---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3c27f8b3cf5a5a4b3a50b0c2cd2498cb61e4686fcc5bba47ce0b397ad850e2d
title: Qualification Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/responses/connect-responses-qualification-context-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-qualification-context-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9349ab218a05462de8767a1127df18ec3b9a115f9fc505850797872f9c4d5709
products:
  - Revenue Cloud
---

# Qualification Context

Output representation of the details about the product qualification.

## JSON Example


```nolang
{
  "qualificationContext": {
    "isQualified": true
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isQualified`|Boolean|Indicates whether the product is qualified (`true`) or not (`false`).|Small, 67.0|67.0|
|`reason`|String|Specifies the reason for product qualification or disqualification.|Small, 67.0|67.0|

