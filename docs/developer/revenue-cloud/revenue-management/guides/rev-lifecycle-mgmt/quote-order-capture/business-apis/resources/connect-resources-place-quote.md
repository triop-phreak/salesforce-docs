---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6241a9de7791e1c61ee32266a8494c65fe6f44556f9c1b8691d159c4ef7853b4
title: Place Quote (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/resources/connect-resources-place-quote.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-place-quote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4670d0d38da695b612a034cd096bc8639432a7fb5e8fe7da4debc215df1c1a2b
products:
  - Revenue Cloud
---

# Place Quote (POST)

Create a quote to discover and price products and services. Additionally, insert, update, or delete a quote line item.

You can also group quote line items based on location, work types, or departments, if groups are enabled for your org. Groups provide a visualization of the products to view large quotes.

This API supports a maximum of 300 transaction line items.

**note:** This API has been deprecated as of API version 63.0. In API version 63.0 and later, use the new [Place Sales Transaction](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_place_sales_transaction.htm) API.

## Special Access Rules

You need the Create on Quotes user permission to create quotes.

## Resource


```nolang
/commerce/quotes/actions/place
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/quotes/actions/place
```

## Available Version

60.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**

This example shows a sample request to create a quote.


```nolang
{
  "pricingPref": "System",
  "configurationInput": "RunAndAllowErrors",
  "configurationOptions": {
    "validateProductCatalog": true,
    "validateAmendRenewCancel": true,
    "executeConfigurationRules": true,
    "addDefaultConfiguration": true
  },  "graph": {
    "graphId": "createQuote",
    "records": [{ 
        "referenceId": "refQuote",
        "record": {
          "attributes": {
            "type": "Quote",
            "method": "POST"
          },
          "opportunityId": "---",
          "quoteProp1": "value1",
          "quoteProp2": "value2"
        }
      },
      {
        "referenceId": "refQuoteLineItem1",
        "record": {
          "attributes": {
            "type": "QuoteLineItem",
            "method": "POST"
          },
          "QuoteLineItemProp1": "value1",
          "QuoteLineItemProp2": "value2"
        }
      },
      {
      "referenceId": "refQuoteLineItemAttribute",
      "record": {
        "attributes": {
              "type": "QuoteLineItemAttribute",
              "method": "POST"
       },
       "QuoteLineItemId": "@{refQuoteLineItem1.id}",
       "AttributeDefinitionId": "0tjxx0000000001AAA"
      }
}
    ]
  }
}
```

This example shows a sample request to insert, update, or delete a quote line item.


```nolang
{
  "pricingPref": "System",
  "configurationInput": "skip",
  "graph": {
    "graphId": "updateQuote",
    "records": [
      {
        "referenceId": "refQuote",
        "record": {
          "attributes": {
            "type": "Quote",
            "method": "PATCH",
            "id": "0Q0xx0000004E2mCAE"
          },
          "Name": "Quote_Acme"
        }
      },
      {
        "referenceId": "refQuoteLineItemToCreate1",
        "record": {
          "attributes": {
            "type": "QuoteLineItem",
            "method": "POST"
          },
          "QuoteId": "0Q0xx0000004E2mCAE",
          "PricebookEntryId": "01uxx0000008yXPAAY",
          "Product2Id": "01txx0000006i2UAAQ",
          "Quantity": 2.0,
          "UnitPrice": 800.0,
          "PeriodBoundary": "Anniversary",
          "BillingFrequency": "Monthly",
          "StartDate": "2024-03-11"
        }
      },
      {
        "referenceId": "refQuoteLineItemToPatch2",
        "record": {
          "attributes": {
            "type": "QuoteLineItem",
            "method": "PATCH",
            "id": "0Q0xx0000004E2mCAE"
          },
          "Quantity": 2.0,
          "UnitPrice": 600.0
        }
      },
      {
        "referenceId": "refQuoteLineItemToDelete3",
        "record": {
          "attributes": {
            "type": "QuoteLineItem",
            "method": "DELETE",
            "id": "0Q0xx0000004E2mYLK"
          }
        }
      }
    ]
  }
}
```

This example shows a sample request to define grouping of quote line items.


```nolang
{
   "pricingPref": "Force",
   "configurationInput": "skip",
   "graph": {
      "graphId": "groupLines",
      "records": [
         {
            "referenceId": "refQuote",
            "record": {
               "attributes": {
                  "type": "Quote",
                  "method": "PATCH",
                  "id":"0Q0xx0000004C99CAE"
               },
               "Name": "From Place Quote API"
            }
         },
         {
            "referenceId": "refQlg1",
            "record": {
               "attributes": {
                  "type": "QuoteLineGroup",
                  "method": "POST",
                  "action": "GroupBy",
                  "criteria": {
                    "Quantity": 1
                  }
               },
               "Name": "From Place Quote API Group",
               "QuoteId": "@{refQuote.id}"
            }
         },
         {
            "referenceId": "refQuoteItem1",
            "record": {
               "attributes": {
                  "type": "QuoteLineItem",
                  "method": "PATCH",
                  "id":"0QLxx0000004DJcGAM"
               },
               "QuoteLineGroupId": "@{refQlg1.id}",
               "Quantity": 1
            }
         }
      ]
   }
}
```

This example shows a sample request for the initial grouping of the quote with the quote lines assigned to the first group.


```nolang
{
  "pricingPref": "Force",
  "graph": {
    "graphId": "test",
    "records": [
      {
        "referenceId": "refQuote",
        "record": {
          "attributes": {
            "type": "Quote",
            "method": "PATCH",
            "id": "0Q0xx0000004CAmCAM"
          }
        }
      },
      {
        "referenceId": "refQlg1",
        "record": {
          "attributes": {
            "type": "QuoteLineGroup",
            "method": "POST",
            "action": "GroupAll"
          },
          "Name": "From PQ API Group",
          "QuoteId": "@{refQuote.id}"
        }
      }
    ]
  }
}
```

This example shows a sample request to ungroup a quote but retain the quote lines.


```nolang
{
   "pricingPref": "Force",
   "configurationInput": "skip",
   "graph": {
      "graphId": "test",
      "records": [
         {
            "referenceId": "refQuote", 
            "record": {
               "attributes": {
                  "type": "Quote",
                  "method": "PATCH",
                  "id":"0Q0xx0000004C99CAE"
               },
               "Name": "From Place Quote API"
            }
         },
         {
            "referenceId": "refQlg1",
            "record": {
               "attributes": {
                  "type": "QuoteLineGroup",
                  "method": "DELETE",
                  "id": "{GroupId}",
                  "action": "Ungroup"
               }
            }
         }
      ]
   }
}
```

This example shows a sample request to create a new group.


```nolang
{
   "pricingPref": "Force",
   "configurationInput": "skip",
   "graph": {
      "graphId": "test",
      "records": [
         {
            "referenceId": "refQuote",
            "record": {
               "attributes": {
                  "type": "Quote",
                  "method": "PATCH",
                  "id":"0Q0xx0000004C99CAE"
               },
               "Name": "From Place Quote API"
            }
         },
         {
            "referenceId": "refQlg1",
            "record": {
               "attributes": {
                  "type": "QuoteLineGroup",
                  "method": "POST"
               },
               "Name": "From PQ API Group",
               "QuoteId": "@{refQuote.id}"
            }
         }
      ]
   }
}
```

This example shows a sample request to delete a group.


```nolang
{
   "pricingPref": "Force",
   "configurationInput": "skip",
   "graph": {
      "graphId": "test",
      "records": [
         {
            "referenceId": "refQuote",
            "record": {
               "attributes": {
                  "type": "Quote",
                  "method": "PATCH",
                  "id":"0Q0xx0000004C99CAE"
               },
               "Name": "From Place Quote API"
            }
         },
         {
            "referenceId": "refQlg1",
            "record": {
               "attributes": {
                  "type": "QuoteLineGroup",
                  "method": "DELETE",
                  "id": "{GroupId}",
                  "action": "DeleteGroup"
               }
            }
         }
      ]
   }
}
```

This example shows a sample request to move a group.


```nolang
{
   "pricingPref": "Force",
   "configurationInput": "skip",
   "graph": {
      "graphId": "test",
      "records": [
         {
            "referenceId": "refQuote",
            "record": {
               "attributes": {
                  "type": "Quote",
                  "method": "PATCH",
                  "id":"0Q0xx0000004C99CAE"
               },
               "Name": "From PlaceQuote Api"
            }
         },
        {
            "referenceId": "0QLxx0000004CBYGA2",
            "record": {
                "attributes": {
                    "type": "QuoteLineItem",
                    "method": "PATCH"
                    "id": "0QLxx0000004CBYGA2"
                },
                "Quantity": 2,
                "QuoteLineGroupId": "@{GroupId2}"
            }
      ]
   }
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`catalog​RatesPref`|String|Rate card entries defined in the catalog that must be fetched for quote line items with usage-based pricing during the quote creation process. Valid values are `Fetch`—Retrieves the rate card entries defined in the catalog for quote line items during the quote creation process or `Skip`—Skips the retrieval of rate card entries for quote line items during the quote creation process. The default value is `Skip`. This property is available when the Usage-Based Selling feature is enabled.|Optional|62.0|
|`configuration​Input`|String|Configuration input for the place quote process. Valid values are `RunAndAllowErrors`, `RunAndBlockErrors`, or `Skip`. The default value is `RunAndBlockErrors`.|Optional|60.0|
|`configuration​Options`|[Configuration Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configuration-options-input.md)|Configuration options during the ingestion process.|Optional|60.0|
|`graph`|[Object Graph Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-object-graph-input.md)|The sObject graph representing the quote structure. You can perform create, update, or delete operations on objects from the Sales Transaction context definition by using this property. Additionally, perform create, update, or delete operations on custom objects and fields in your extended context definition.|Required|60.0|
|`pricing​Pref`|String|Pricing preference during the quote process. Valid values are `Force`, `Skip`, or `System`. The default value is `System`.|Optional|60.0|

## Response Body for POST

[Place Quote](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-place-quote-output.md)

