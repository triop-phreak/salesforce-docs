---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 770987d4d79e8b45958a55b0d63d2811c572cf38cee010a40ba196dd0369c56b
title: Add Products to Survey
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/resources/connect_resources_add_products_to_survey.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_add_products_to_survey.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2122dac1ac2f7a479cb5852b49ab3807d630f62809de259ab4ab1517085d55c2
products:
  - Consumer Goods
---
# Add Products to Survey

Adds the given products to the visit and returns their Product Survey indicator tree.

| Property | Value |
| --- | --- |
| Resource | `/connect/industries/retail/visit-execution/add-products-to-survey` |
| Available version | 68.0 |
| Requires Chatter | No |
| HTTP method | `POST` |

## Request Body

### Add Products to Survey Input

Input representation to add products to a visit's product survey.

#### JSON Example

```json
{
  "visitId": "a0Vxx0000000001AAA",
  "productIds": [
    "01txx0000000002AAA"
  ]
}
```

#### Properties

| Name | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| `visitId` | String | Specifies the visit to add products to. | Optional | 68.0 |
| `productIds` | String[] | Specifies the products to add. At least one product is required. Duplicate product identifiers are ignored. | Optional | 68.0 |

## Response Body

### Product Survey Output

Output representation of all products for a visit with their indicators and preset values. Returns a maximum of 500 products.

#### JSON Example

```json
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

#### Properties

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| `visitId` | String | Stores the visit record ID. | 68.0 |
| `visitDate` | String | Indicates the planned visit start time as date only (`yyyy-MM-dd`). Fallback: `ActualVisitStartTime`, then today's date. Used for assessment task definition ValidFrom or ValidTo filtering. | 68.0 |
| `visitSpecName` | String | Stores the human-readable name of the visit specification. | 68.0 |
| `plannedVisitStartTime` | DateTime | Indicates the planned visit start time as ISO datetime. | 68.0 |
| `plannedVisitEndTime` | DateTime | Indicates the planned visit end time as ISO datetime. | 68.0 |
| `visitStatus` | String | Indicates the visit status. One of: Planned, InProgress, Completed, Abandoned, Unscheduled, None, Error. | 68.0 |
| `accountId` | String | Identifies the retail store account. | 68.0 |
| `visitSpecId` | String | Identifies the visit specification used for assessment task definition eligibility scoping. | 68.0 |
| `internalOrganizationUnitId` | String | Identifies the internal organization unit that scopes this visit specification. | 68.0 |
| `products` | Product Output[] | Contains all products for this visit with their task definitions and indicators. Sorted by `Product2.Name`. In Single Product Refresh mode, this array contains exactly one product. The array is empty when `productId` was not found. | 68.0 |
| `metadata` | Product Survey Metadata Output | Provides summary counts. | 68.0 |
| `responseStatus` | Response Status | Indicates whether the API call succeeded or failed, along with a response code and message. | 68.0 |
