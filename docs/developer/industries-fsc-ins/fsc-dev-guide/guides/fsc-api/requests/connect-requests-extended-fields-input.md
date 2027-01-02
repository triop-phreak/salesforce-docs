---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10b1f1943b897ef1a1f8411d548fd91d23662ca7f7af63bcacc68d2577b4353a
title: Extended Fields Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-extended-fields-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-extended-fields-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8164a23fd4dca395305b4d8d7c015869e09f1db077315ce6bc61ea7d28970804
products:
  - Financial Services
---

# Extended Fields Input

Input representation for extended fields.

## Root XML tag

`<extendedFields>`

## JSON Example


```nolang
{
  "extendedFields": [
    {
      "name": "assigned_to",
      "value": "abcd"
    },
    {
      "name": "ownership",
      "value": true
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`name`|String|Name of the custom field.|Optional|48.0|
|`value`|String|Value of the custom field.|Optional|48.0|

