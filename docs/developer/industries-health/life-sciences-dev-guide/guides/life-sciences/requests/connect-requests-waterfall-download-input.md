---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a732f106be16d7689ab91a5f299abceeaf08218febc7bad3916de5094046160
title: Waterfall Download Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/requests/connect-requests-waterfall-download-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-waterfall-download-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7dde245394a2c19a4a60c0f8a567359149d68a345221f542de003e318f2a90f3
products:
  - Life Sciences
---

# Waterfall Download Input

The request payload containing line items for which to fetch pricing waterfall data.

## JSON example


```nolang
{
  "lineItems": [
    {
      "lineItemId": "0Q0fj0000005csfCAA",
      "executionId": "6719855753007"
    },
    {
      "lineItemId": "0Q0fj0000005csfCAB",
      "executionId": "6719855753008"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`lineItems`|List\<Object>|A list of line item and execution ID pairs used to retrieve pricing waterfall data.|Required|
|`lineItemId`|String|The Salesforce ID of the line item for which to fetch the pricing waterfall. This property is a child of each object in `lineItems`.|Required|
|`executionId`|String|The execution key that identifies which pricing run’s waterfall to fetch. A line item can have multiple pricing executions over time. This property is a child of each object in `lineItems`.|Required|

