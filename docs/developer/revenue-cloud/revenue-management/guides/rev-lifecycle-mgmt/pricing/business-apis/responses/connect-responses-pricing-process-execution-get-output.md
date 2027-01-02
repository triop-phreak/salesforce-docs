---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1ca202f1a073d335a76f6e8eac81cb26b61d895a3c4cc41886c14c4ce9a71bc
title: Pricing Process Execution Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-pricing-process-execution-get-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-process-execution-get-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9270d028b7af20c816b7d823a131ffaa26d967faa83e5f304a40d988d474cbc9
products:
  - Revenue Cloud
---

# Pricing Process Execution Response

Output representation of the details of a pricing process execution.

## JSON Example


```nolang

 {
  "error": {},
  "isSuccess": true,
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
      "status": "Partial_Success"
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
      "status": "Partial_Success"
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
|`error`|[Pricing Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-error-response.md)|Error encountered during the processing of the API request.|Small, 63.0|63.0|
|`isSuccess`|Boolean|Indicates whether the response was generated successfully (`true`) or not (`false`).|Small, 63.0|63.0|
|`pricingProcess​ExecutionList`|[Pricing Process Execution List](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-process-execution-output.md) []|List of the execution details of the pricing process.|Small, 63.0|63.0|

