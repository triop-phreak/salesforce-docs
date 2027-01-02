---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c73a2430c66168984fbf8d12f3aeb71f3b9f5096c9eea5b03992abc1916c258
title: Price Comparison Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-price-comparison-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-price-comparison-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ab8b70f2049baabe9ec54590b6d0b42e0c44a9628ce7a890caa246b8ce36f8d
products:
  - Insurance
---

# Price Comparison Response

Output representation of the price impact that's calculated for a group census. The response includes the available product categories, the event summary, the rating periods, the currency, and a flat list of comparison items that carry the previous and current amounts for each plan, group class, member, and coverage.

## JSON Example

This JSON sample shows a response with price comparison details when `fetchAttributes` is set to `false` by default.


```nolang
{
  "categories": {
    "dental": "Dental",
    "vision": "Vision"
  },
  "comparisons": [
    {
      "category": null,
      "current": {
        "attributes": [],
        "fee": 400.00,
        "id": "0rHxx000000001aEAA",
        "premium": 2000.00,
        "tax": 180.00,
        "total": 2580.00
      },
      "durationKey": "dur1",
      "id": "identifier1",
      "name": null,
      "node": "summary",
      "parent": null,
      "previous": {
        "attributes": [],
        "fee": 200.00,
        "id": "0rHxx000000002bEAA",
        "premium": 1800.00,
        "tax": 180.00,
        "total": 2180.00
      }
    },
    {
      "category": "vision",
      "current": {
        "attributes": [],
        "fee": 40.00,
        "id": "0rHxx000000003cEAA",
        "premium": 2000.00,
        "tax": 180.00,
        "total": 2220.00
      },
      "durationKey": "dur1",
      "id": "identifier2",
      "name": "Vision Gold",
      "node": "plan",
      "parent": null,
      "previous": {
        "attributes": [],
        "fee": 20.00,
        "id": "0rHxx000000004dEAA",
        "premium": 1800.00,
        "tax": 180.00,
        "total": 2000.00
      }
    }
  ],
  "currencyInfo": {
    "locale": "en_US",
    "name": "USD",
    "symbol": "$"
  },
  "durations": [
    {
      "effectiveFrom": "2026-01-01",
      "effectiveTo": "2026-12-31",
      "key": "dur1"
    }
  ],
  "errors": [],
  "isSuccess": true,
  "summary": {
    "endorse": 10,
    "enrollment": 0,
    "hire": 20,
    "terminate": 10
  }
}
```

This JSON sample shows a response with attribute comparison details when `fetchAttributes` is set to `true`.


```nolang
{
    "categories": {
      "dental": "Dental",
      "vision": "Vision"
    },
    "comparisons": [
      {
        "current": {
          "attributes": [],
          "id": "0rHxx000000001aEAA"
        },
        "durationKey": "dur1",
        "id": "identifier1",
        "node": "summary",
        "previous": {
          "id": "0rIxx000000001bEAA",
          "attributes": [
            {
              "name": "copay",
              "value": "100",
              "type": "Currency"
            },
            {
              "name": "coinsurance",
              "value": "10",
              "type": "Percent"
            }
          ]
        }
      },
      {
        "category": "vision",
        "current": {
          "attributes": [],
          "id": "0rHxx000000003cEAA"
        },
        "durationKey": "dur1",
        "id": "identifier2",
        "name": "Vision Gold",
        "node": "plan",
        "previous": {
          "id": "0rIxx000000003dEAA",
          "attributes": [
            {
              "name": "copay",
              "value": "100",
              "type": "Currency"
            },
            {
              "name": "coinsurance",
              "value": "10",
              "type": "Percent"
            }
          ]
        }
      }
    ],
    "currencyInfo": {
      "locale": "en_US",
      "name": "USD",
      "symbol": "$"
    },
    "durations": [
      {
        "effectiveFrom": "2026-01-01",
        "effectiveTo": "2026-12-31",
        "key": "dur1"
      }
    ],
    "errors": [],
    "isSuccess": true,
    "summary": {
      "endorse": 10,
      "enrollment": 0,
      "hire": 20,
      "terminate": 10
    }
  }
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`categories`|Map\<String, String>|Map of the product categories that are available for the group census, where the key is the category ID and the value is the category label. Pass a key from this map as the `category` property of a later request to filter the comparison.|Small, 68.0|68.0|
|`comparisons`|[Price Comparison Item Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-price-comparison-item.md)[]|Flat list of the comparison items for the group census. Each item carries the previous and current amounts for a node in the hierarchy, such as the overall summary, a plan, a group class, a member, or a coverage.|Small, 68.0|68.0|
|`currencyInfo`|[Price Comparison Currency Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-price-comparison-currency.md)|Currency in which all the amounts in the response are expressed. All the amounts use the org currency.|Small, 68.0|68.0|
|`durations`|[Price Comparison Duration Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-price-comparison-item-duration.md)[]|List of the rating periods that the comparison covers. Comparison items refer to these periods through their `durationKey` property.|Small, 68.0|68.0|
|`errors`|[Error Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of the errors that occurred while the price comparison was calculated. The list is empty when `isSuccess` is `true`.|Small, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the price comparison is calculated successfully (`true`) or not (`false`).|Small, 68.0|68.0|
|`summary`|[Price Comparison Summary Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-price-comparison-summary.md)|Counts of the membership events in the group census, such as hires, endorsements, and terminations, that contribute to the price change.|Small, 68.0|68.0|

