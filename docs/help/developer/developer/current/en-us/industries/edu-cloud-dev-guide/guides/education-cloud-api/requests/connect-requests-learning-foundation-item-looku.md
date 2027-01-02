---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b64d2bf242fc4752f680348b0a77c602ccbf7ecd500c0849e29532e17db16b2
title: Learning Foundation Item Lookup Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-learning-foundation-item-looku.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-learning-foundation-item-looku.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9057ed00135ea3c7ebe8106dcce7e320e563478b72936c981817c4b77b1614cb
products:
  - Education
---

# Learning Foundation Item Lookup Input

Input representation of the lookup details for a learning foundation item.

## JSON Example


```nolang
{
  "deleteRecords": [
    {
      "foundationItemId": "0wwLT00000004gLYAQ"
    },
    {
      "foundationItemId": "0wwLT00000004elYAA"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`foundation​ItemId`|String|Learning course ID to be deleted. This ID represents a prerequisite, corequisite, or recommendation to be removed from the learning record.|Optional|62.0|

