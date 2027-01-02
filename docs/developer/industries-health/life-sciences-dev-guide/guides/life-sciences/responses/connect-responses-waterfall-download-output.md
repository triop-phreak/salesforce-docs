---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79a6ca952e6a022d1063ffdf56faef1b4516304c6b3f33393eeef8c8ad79d1d3
title: Waterfall Download Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-waterfall-download-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-waterfall-download-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c72e48edb487c6895216041a2fc651e223a5919bbd0d3567cff803fc9769d877
products:
  - Life Sciences
---

# Waterfall Download Output

The response containing the pricing waterfall data for the requested line items.

## JSON example


```nolang
{
  "success": true,
  "message": null,
  "code": "200",
  "lineItemResults": [
    {
      "currencyCode": "USD",
      "error": null,
      "executionEndTimestamp": "2023-07-31T20:11:29.625Z",
      "executionId": "gdLVwn2x1uats2xWMAjV",
      "executionStartTimestamp": null,
      "lineItemId": "item1",
      "success": true,
      "usageType": "Pricing",
      "output": {
        "quantity": "10",
        "netUnitPrice": "10",
        "subtotal": "100"
      },
      "waterfall": []
    },
    {
      "currencyCode": "USD",
      "error": null,
      "executionEndTimestamp": "2023-07-31T20:12:15.000Z",
      "executionId": "hdMWxo3y2vbut3xXNBlW",
      "executionStartTimestamp": null,
      "lineItemId": "item2",
      "success": true,
      "usageType": "Pricing",
      "output": {
        "quantity": "5",
        "netUnitPrice": "8",
        "subtotal": "40"
      },
      "waterfall": []
    }
  ]
}
```

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`success`|Boolean|Indicates whether the request finished normally and returned waterfall data for at least one line item (`true`), or whether the request was invalid, every line item failed, or an unhandled exception occurred (`false`).|
|`message`|String|A failure message, if applicable.|
|`code`|String|The API response code. Returns `200` when the request is processed successfully, including partial success. Returns `500` when the request is invalid, when all line items fail, or when an unhandled exception occurs.|
|`lineItemResults`|List\<[Line Item Waterfall Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-line-item-waterfall-response.html)>|An array of waterfall results for each requested line item.|

