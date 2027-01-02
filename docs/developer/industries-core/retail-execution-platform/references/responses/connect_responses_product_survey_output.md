---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b42fb3ae1ba59f7fd34e7b81955ff2488cb04b865495a6acf620d78c1cc1482
title: Product Survey Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_product_survey_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_product_survey_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95256eeed97538b453c64a00fdeab7c85e2889e6eb9f5c2902eac9a102216e41
products:
  - Consumer Goods
---
# Product Survey Output

Output representation of all products for a visit with their indicators and preset values. Returns a maximum of 500 products.

## JSON Example

```
{
  "visitId": "a0Vxx0000000001AAA",
  "visitDate": "2026-08-17",
  "visitSpecName": "Standard Store Check",
  "plannedVisitStartTime": "2026-08-17T09:00:00Z",
  "plannedVisitEndTime": "2026-08-17T10:00:00Z",
  "visitStatus": "Planned",
  "accountId": "001xx000003GadmAAC",
  "visitSpecId": "a0Wxx0000000001AAA",
  "internalOrganizationUnitId": "0gJxx00000000srEAA",
  "products": [
    {
      "productId": "01txx0000000001AAA",
      "productCategory": "Beverages",
      "computedFields": {
        "Product2.Name": "Cola 12pk"
      },
      "productSource": "Planned",
      "imageUrl": "https://example.com/img/cola.png",
      "taskDefinitions": [
        {
          "id": "a0Exx0000000002AAA",
          "indicators": [
            {
              "id": "a0Hxx0000000002AAA",
              "label": "Facing Count"
            }
          ]
        }
      ]
    }
  ],
  "metadata": {
    "totalTaskDefinitions": 1,
    "totalIndicatorDefinitions": 1,
    "answeredIndicatorDefinitions": 0,
    "totalProducts": 1
  },
  "responseStatus": "SUCCESS"
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`visitId`|String|Stores the visit record ID.|68.0|
|`visitDate`|String|Indicates the planned visit start time as date only (yyyy-MM-dd). Fallback: ActualVisitStartTime, then today's date. Used for assessment task definition ValidFrom or ValidTo filtering.|68.0|
|`visitSpecName`|String|Stores the human-readable name of the visit specification.|68.0|
|`plannedVisitStartTime`|DateTime|Indicates the planned visit start time as ISO datetime.|68.0|
|`plannedVisitEndTime`|DateTime|Indicates the planned visit end time as ISO datetime.|68.0|
|`visitStatus`|String|Indicates the visit status. One of: Planned, InProgress, Completed, Abandoned, Unscheduled, None, Error.|68.0|
|`accountId`|String|Identifies the retail store account.|68.0|
|`visitSpecId`|String|Identifies the visit specification used for assessment task definition eligibility scoping.|68.0|
|`internalOrganizationUnitId`|String|Identifies the internal organization unit that scopes this visit specification.|68.0|
|`products`|[Product Output](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_product_output.md)[]|Contains all products for this visit with their task definitions and indicators. Sorted by Product2.Name. In Single Product Refresh mode, this array contains exactly one product. The array is empty when productId was not found.|68.0|
|`metadata`|[Product Survey Metadata Output](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_product_survey_metadata_output.md)|Provides summary counts.|68.0|
|`responseStatus`|[Response Status](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_response_status.md)|Indicates whether the API call succeeded or failed, along with a response code and message.|68.0|
