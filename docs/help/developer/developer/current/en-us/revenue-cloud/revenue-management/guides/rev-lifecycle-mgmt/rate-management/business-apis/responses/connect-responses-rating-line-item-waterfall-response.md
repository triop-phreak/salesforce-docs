---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07e8fd0055021a8c55cc592bf6e770838cfcd088a1f4d892dd1c162925279584
title: Line Item Waterfall Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/rate-management/business-apis/responses/connect-responses-rating-line-item-waterfall-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-rating-line-item-waterfall-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dcb0d290d77a5bb7f2c6712d17ec0e57f829b6a294c43f22696ffc52cc66ea3
products:
  - Revenue Cloud
---

# Line Item Waterfall Response

Output representation of the line item waterfall response.

## JSON Example


```nolang
{
       "currencyCode": "USD",
       "error": null,
       "executionEndTimestamp": "2023-07-31T20:11:29.625Z",
       "executionId": "gdLVwn2x1uats2xWMAjV",
       "executionStartTimestamp": null,
       "lineItemId": "item1",
       "success": true,
       "usageType":"Rating",
       "output": {
          "quantity": "10",
          "netUnitPrice": "10",
          "subtotal": "100"
        },
        "waterfall": []
}

```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`context​Definition​VersionId`|String|Context definition version ID of the rating procedure.|Small, 62.0|62.0|
|`context​MappingId`|String|Context mapping ID of the record.|Small, 62.0|62.0|
|`currency​Code`|String|Currency code. For example, USD or INR.|Small, 62.0|62.0|
|`error`|[Rating Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-rating-error-response.md)|Details of any errors.|Small, 62.0|62.0|
|`execution​End​Timestamp`|String|End timestamp of procedure execution.|Small, 62.0|62.0|
|`execution​Id`|String|Execution ID of a particular execution of a rating procedure.|Small, 62.0|62.0|
|`execution​Start​Timestamp`|String|Start timestamp of procedure execution.|Small, 62.0|62.0|
|`line​ItemId`|String|Line item ID for which the price is being calculated.|Small, 62.0|62.0|
|`output`|Map\<String, Object>|Output of the rating procedure.|Small, 62.0|62.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 62.0|62.0|
|`usage​Type`|String|Usage type of the waterfall log record.|Small, 62.0|62.0|
|`waterfall`|[Rating Waterfall Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-rating-waterfall-response.md)[]|Details of the rating waterfall.|Small, 62.0|62.0|

