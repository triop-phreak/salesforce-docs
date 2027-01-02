---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ff99337aaa199d895640902c64c7ca01e4b912c870bd188632659b2ca8115ad
title: Additional Criteria Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/requests/connect-requests-additional-criteria.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/connect-requests-additional-criteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 197448dd81d600c33736bf1a9e99b9d00e217fef8647cffe8170d9278ddf7f6d
products:
  - Automotive
---

# Additional Criteria Input

Input representation of the additional event criteria generated during inbound events.

## JSON Example


```nolang
{
  "additionalEventCriteria": {
    "fieldList": [
      {
        "field": "priority__c",
        "value": "high"
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fieldList`|[Field Match[]](connect-requests-field-list.md)|List of field matches during incoming events.|Optional|60.0|

