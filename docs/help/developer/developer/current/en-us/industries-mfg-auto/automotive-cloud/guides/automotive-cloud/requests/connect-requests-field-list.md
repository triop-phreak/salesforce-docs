---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86ae6e511eb72ee48fea5692a7f652560bfc48149e7ba59ee380b66ccc02acc1
title: Field List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/requests/connect-requests-field-list.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/connect-requests-field-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6c7a5917f6067f761961c161c8d60e7edda18ebc0e10b4f1f7bd38c74be5b15
products:
  - Automotive
---

# Field List

Input representation of a field match that contains the field name and value.

## JSON Example


```nolang
{
  "fieldList": [
    {
      "field": "priority__c",
      "value": "high"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`field`|String|Name of the field.|Optional|60.0|
|`value`|Object|Field value of the additional criteria for incoming events.|Optional|60.0|

