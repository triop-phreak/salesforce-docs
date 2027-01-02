---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 836c64ff24140c11a91f10609314c7eab9e9c156278b2e9c9522f43b995db17c
title: Pricing Process Execution List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-pricing-process-execution-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-process-execution-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a30d5755e7445c6b179d0536b6a353dc91c71dd670423236ead30eaf0a446bb
products:
  - Revenue Cloud
---

# Pricing Process Execution List

Output representation of the execution details for different types of the pricing processes.

## JSON Example


```nolang

 {
  "pricingProcessExecutionList": [
    {
      "executionId": "12345",
      "executionType": "Pricing_Line",
      "executionTypeId": "111_LineItem1",
      "message": "The Pricing API execution was successful.",
      "status": "Success"
    },
    {
      "executionId": "12345",
      "executionType": "Api_Execution",
      "executionTypeId": "333",
      "status": "Success"
    },
    {
      "executionId": "12345",
      "executionType": "Discovery",
      "executionTypeId": "222",
      "status": "Success"
    },
    {
      "executionId": "12345",
      "executionType": "Pricing",
      "executionTypeId": "111",
      "status": "Failure"
    },
    {
      "executionId": "12345",
      "executionType": "Discovery_Line",
      "executionTypeId": "222_LineItem1",
      "status": "Success"
    },
    {
      "executionId": "12345",
      "executionType": "Pricing_Line",
      "executionTypeId": "111_LineItem2",
      "status": "Failure"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`executionId`|String|Unique ID that's generated each time a pricing process is executed.|Small, 63.0|63.0|
|`executionType`|String|Type of the execution that's defined internally within the pricing API.|Small, 63.0|63.0|
|`executionTypeId`|String|Unique execution type ID that's generated internally for process executions, such as pricing or discovery procedures.|Small, 63.0|63.0|
|`message`|String|Message that's generated when a pricing process is executed.|Small, 63.0|63.0|
|`status`|String|Execution process status for a line item. Valid values are `Failure`, `Partial_Success`—Applies to `Pricing` and `Discovery` procedures when execution for some line items fails, or `Success`.|Small, 63.0|63.0|

