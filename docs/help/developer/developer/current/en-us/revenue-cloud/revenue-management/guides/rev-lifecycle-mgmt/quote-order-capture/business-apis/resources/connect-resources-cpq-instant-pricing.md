---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 976225a42cce7e1a771ff9dcfb082a3576c91560f348ca0c73f605302933df87
title: Instant Pricing (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/resources/connect-resources-cpq-instant-pricing.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-cpq-instant-pricing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3073aae47f10438202dc8ee3d1d7ffce81cbdd2e470e0e8aa906a10dc6ce0167
products:
  - Revenue Cloud
---

# Instant Pricing (POST)

Fetch instant pricing data on the quote or order line data grid and associated summary component. This API offers capabilities to either create a context or update the existing one based on the provided context ID.

You can also group quote line items or order items based on location, work types, or departments, if groups are enabled for your org. Groups provide a visualization of the products to view large quotes.

## Resource


```nolang
/industries/cpq/quotes/actions/get-instant-price
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/industries/cpq/quotes/actions/get-instant-price
```

## Available Version

60.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "correlationId": "7847127122596",
  "contextId": "0000000b28op21g00281751271041790cc1e5686282849a387dd3c59b310418b",
  "records": [
    {
      "referenceId": "0Q0xx0000004DOSCA2",
      "record": {
        "attributes": {
          "type": "Quote",
          "method": "POST"
        },
        "Name": "Test Quote Proration Pricing",
        "OpportunityId": "006xx000001a4ISAAY",
        "Pricebook2Id": "01sxx0000005ptpAAA"
      }
    },
    {
      "referenceId": "refQuoteLine",
      "record": {
        "attributes": {
          "type": "QuoteLineItem",
          "method": "POST"
        },
        "QuoteId": "0Q0xx0000004DOSCA2",
        "PricebookEntryId": "01uxx0000008zHmAAI",
        "Product2Id": "01txx0000006jmWAAQ",
        "Quantity": 2,
        "UnitPrice": 25,
        "StartDate": "2022-09-28",
        "EndDate": "2028-09-27",
        "PeriodBoundary": "ANNIVERSARY",
        "BillingFrequency": "ANNUAL"
      }
    }
  ]
}
```

This example shows a sample request to specify grouping of lines based on criteria.


```nolang
{
    "contextId": "0000000b28op21g00281751271041790cc1e5686282849a387dd3c59b310418b",
    "correlationId": "7847127122596",
    "records": [
        {
            "referenceId": "0Q0xx0000004DOSCA2",
            "record": {
                "attributes": {
                    "type": "Quote",
                    "method": "PUT"
                }
            }
        },
        {
            "referenceId": "0QLxx0000004F3gGAE",
            "record": {
                "attributes": {
                    "type": "QuoteLineItem",
                    "method": "PUT"
                },
                "Quantity": 5
            }
        }, {
            "referenceId": "0QLxx0000004F3hGAE",
            "record": {
                "attributes": {
                    "type": "QuoteLineItem",
                    "method": "PUT"
                },
                "Quantity": 2
            }
        },
        {
            "referenceId": "GroupId1",
            "record": {
                "attributes": {
                    "type": "QuoteLineGroup",
                    "method": "POST",
                    "action": "GroupBy",
                    "criteria": {
                        "Quantity": 5
                    }
                },
                "Name": "record"
            }
        }, {
            "referenceId": "GroupId2",
            "record": {
                "attributes": {
                    "type": "QuoteLineGroup",
                    "method": "POST",
                    "action": "GroupBy",
                    "criteria": {
                        "Quantity": 2
                    }
                },
                "Name": "record1",
            }
        }
    ]
}
```

This example shows a sample request for the initial grouping of the quote with the quote lines assigned to the first group.


```nolang
{
    "contextId": "0000000b28op21g00281751271041790cc1e5686282849a387dd3c59b310418b",
    "correlationId": "7847127122596",
    "records": [
        {
            "referenceId": "0Q0xx0000004CAgCAM",
            "record": {
                "attributes": {
                    "type": "Quote",
                    "method": "PUT"
                }
            }
        },
        {
            "referenceId": "GroupId1",
            "record": {
                "attributes": {
                    "type": "QuoteLineGroup",
                    "method": "POST",
                    "action": "GroupAll" 
                },
                "Name": "sample"
            }
        }
    ]
}
```

This example shows a sample request to ungroup a quote but retain the quote lines.


```nolang
{
    "contextId": "0000000b28op21g00281751271041790cc1e5686282849a387dd3c59b310418b",
    "correlationId": "7847127122596",
    "records": [
        {
            "referenceId": "0Q0xx0000004CAgCAM",
            "record": {
                "attributes": {
                    "type": "Quote",
                    "method": "PUT"
                }
            }
        },
         {
            "referenceId": "0QLxx0000004CBYGA2",
            "record": {
                "attributes": {
                    "type": "QuoteLineItem",
                    "method": "PUT"
                },
                "Quantity": 2,
                "QuoteLineGroupId": null
            }
        },
        {
            "referenceId": "GroupId1",
            "record": {
                "attributes": {
                    "type": "QuoteLineGroup",
                    "method": "DELETE",
                    "action": "Ungroup"
                }
            }
        }
    ]
}
```

This example shows a sample request to create a new group.


```nolang
{
    "contextId": "0000000b28op21g00281751271041790cc1e5686282849a387dd3c59b310418b",
    "correlationId": "7847127122596",
    "records": [
        {
            "referenceId": "0Q0xx0000004CAgCAM",
            "record": {
                "attributes": {
                    "type": "Quote",
                    "method": "PUT"
                }
            }
        },
        {
            "referenceId": "GroupId1",
            "record": {
                "attributes": {
                    "type": "QuoteLineGroup",
                    "method": "POST"
                },
                "Name": "sample"
            }
        }
    ]
}
```

This example shows a sample request to delete a group.


```nolang
{
    "contextId": "0000000b28op21g00281751271041790cc1e5686282849a387dd3c59b310418b",
    "correlationId": "7847127122596",
    "records": [
        {
            "referenceId": "0Q0xx0000004CAgCAM",
            "record": {
                "attributes": {
                    "type": "Quote",
                    "method": "PUT"
                }
            }
        },
        {
            "referenceId": "GroupId1",
            "record": {
                "attributes": {
                    "type": "QuoteLineGroup",
                    "method": "DELETE",
                    "action": "DeleteGroup"
                },
                "Name": "sample"
            }
        }
    ]
}
```

This example shows a sample request to move a group.


```nolang
{
    "contextId": "0000000b28op21g00281751271041790cc1e5686282849a387dd3c59b310418b",
    "correlationId": "7847127122596",
    "records": [
        {
            "referenceId": "0Q0xx0000004CAgCAM",
            "record": {
                "attributes": {
                    "type": "Quote",
                    "method": "PUT"
                }
            }
        },
        {
            "referenceId": "0QLxx0000004CBYGA2",
            "record": {
                "attributes": {
                    "type": "QuoteLineItem",
                    "method": "PUT"
                },
                "Quantity": 2
                "QuoteLineGroupId": "{@GroupId2}"
            }
        },
    ]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextId`|String|ID generated by the context service. If you don’t specify a context ID, a new context is created.|Optional|59.0|
|`correlationId`|String|Client-generated ID for tracking multiple related API requests.|Optional|59.0|
|`records`|[Object with Reference Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-object-with-reference-input.md)[]|List of pricing data to be fetched.|Required|59.0|

## Response Body for POST

[Instant Pricing](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-get-instant-pricing-output.md)

