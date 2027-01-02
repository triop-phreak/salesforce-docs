---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19d9c54355ec9e90e754b4f00931d3c228e870d6f4e8d9b0d5666f055381f6cd
title: Place Order (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/resources/connect-resources-place-order.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-place-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9547811ac6e94f75feff19568d39b3b912ec0c1489f3f87f188cf8beb8be2216
products:
  - Revenue Cloud
---

# Place Order (POST)

Place orders with integrated pricing, configuration, and validation, and manage them throughout their entire lifecycle. Additionally, update an order or insert order items.

You can also group order items based on location, work types, or departments, if groups are enabled for your org. Groups provide a visualization of the products to view large quotes.

This API supports a maximum of 300 transaction line items.

**note:** This API has been deprecated as of API version 63.0. In API version 63.0 and later, use the new [Place Sales Transaction](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_place_sales_transaction.htm) API.

## Special Access Rules

You need the PlaceOrder API permission set to use this API.

## Resource


```nolang
/commerce/sales-orders/actions/place
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/sales-orders/actions/place
```

## Available Version

60.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "pricingPref": "System",
  "configurationInput": "RunAndAllowErrors",
  "configurationOptions": {
    "validateProductCatalog": true,
    "validateAmendRenewCancel": true,
    "executeConfigurationRules": true,
    "addDefaultConfiguration": true
  },
  "graph": {
    "graphId": "graphId",
    "records": [
      {
        "referenceId": "refOrder",
        "record": {
          "attributes": {
            "type": "Order",
            "method": "POST",
            "Id": "POST"
          }
        }
      },
      {
         "referenceId":"refOrderItem",
         "record":{
         "attributes":{
             "type":"OrderItem",
             "method":"POST"
            },
            "OrderId":"@{refOrder.id}",
            "OrderActionId":"@{refOrderAction.id}",
            "ListPrice":"144.99",
            "Quantity":3,
            "PricebookEntryId":"01uxx0000008yXPAAY",
            "Product2Id":"01txx0000006i2UAAQ",
            "UnitPrice":"199.49"
       }
      }
    ]
  }
}
```

This example shows a sample request to define grouping of order items.


```nolang
{
    "pricingPref": "system",
    "graph": {
        "graphId": "placeOrder",
        "records": [
            {
                "referenceId": "refOrder",
                "record": {
                    "attributes": {
                        "type": "Order",
                        "method": "PATCH",
                        "id": "801xx000003GZ9bAAG"
                    }
                }
            },
            {
                "referenceId": "refOlg1",
                "record": {
                    "attributes": {
                        "type": "OrderItemGroup",
                        "method": "POST"
                    },
                    "Name": "New Group",
                    "OrderId": "@{refOrder.id}"
                }
            }
        ]
    }
}
```

This example shows a sample request to ungroup order items.


```nolang
{
    "pricingPref": "system",
    "graph": {
        "graphId": "placeOrder",
        "records": [
            {
                "referenceId": "refOrder",
                "record": {
                    "attributes": {
                        "type": "Order",
                        "method": "PATCH",
                        "id": "refOrder"
                    }
                }
            },
            {
                "referenceId": "refOlg1",
                "record": {
                    "attributes": {
                        "type": "OrderItemGroup",
                        "method": "DELETE",
                        "id": "refOlg1",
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
    "pricingPref": "system",
    "graph": {
        "graphId": "placeOrder",
        "records": [
            {
                "referenceId": "refOrder",
                "record": {
                    "attributes": {
                        "type": "Order",
                        "method": "PATCH",
                        "id": "refOrder"
                    }
                }
            },
            {
                "referenceId": "refOlg",
                "record": {
                    "attributes": {
                        "type": "OrderItemGroup",
                        "method": "POST"
                    },
                    "Name": "New Group",
                    "OrderId": "@{refOrder.id}"
                }
            }
        ]
    }
}
```

This example shows a sample request to delete a group.


```nolang
{
    "contextId": "",
    "correlationId": "",
    "records": [
        {
            "referenceId": "refOrder",
            "record": {
                "attributes": {
                    "type": "Order",
                    "method": "PATCH",
                    "id": "refOrder"
                }
            }
        },
        {
            "referenceId": "refOlg",
            "record": {
                "attributes": {
                    "type": "OrderItemGroup",
                    "method": "DELETE",
                    "id": "refOlg",
                    "action": "DeleteGroup"
                }
            }
        }
    ]
}
```

This example shows a sample request to group order items based on criteria.


```nolang
{
    "pricingPref": "system",
    "graph": {
        "graphId": "placeOrder",
        "records": [
            {
                "referenceId": "refOrder",
                "record": {
                    "attributes": {
                        "type": "Order",
                        "method": "PATCH",
                        "id": "refOrder"
                    }
                }
            },
            {
                "referenceId": "g0",
                "record": {
                    "attributes": {
                        "type": "OrderItemGroup",
                        "method": "POST",
                        "action": "GroupBy",
                        "criteria": {
                            "BillingFrequency2": null
                        }
                    },
                    "Name": "Billing Frequency: ",
                    "OrderId": "@{refOrder.id}"
                }
            },
            {
                "referenceId": "g1",
                "record": {
                    "attributes": {
                        "type": "OrderItemGroup",
                        "method": "POST",
                        "action": "GroupBy",
                        "criteria": {
                            "BillingFrequency2": "Monthly"
                        }
                    },
                    "Name": "Billing Frequency: Monthly",
                    "OrderId": "@{refOrder.id}"
                }
            }
        ]
    }
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`catalog​RatesPref`|String|Rate card entries defined in the catalog that must be fetched for order items with usage-based pricing during the order creation process. Valid values are `Fetch`—Retrieves the rate card entries defined in the catalog for order items during the order creation process or `Skip`—Skips the retrieval of rate card entries for order items during the order creation process. The default value is `Skip`. This property is available when the Usage-Based Selling feature is enabled.|Optional|62.0|
|`configuration​Input`|String|Configuration input for the place order process. Valid values are `RunAndAllowErrors`—Specifies to run the configuration and to proceed order ingestion upon encountering any configuration errors, `RunAndBlockErrors`—Specifies to run configuration and to block order ingestion upon encountering any configuration errors, or `Skip`—Specifies to skip configuration. The default value is `RunAndBlockErrors`.|Optional|60.0|
|`configuration​Options`|[Configuration Options Input​](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configuration-options-input.md)[]|Configuration options during the ingestion process.|Optional|60.0|
|`graph`|[Object Graph Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-object-graph-input.md)|The sObject graph of the order payload to be ingested. You can perform create, update, or delete operations on objects from the Sales Transaction context definition by using this property. Additionally, perform create, update, or delete operations on custom objects and fields in your extended context definition.|Required|60.0|
|`pricing​Pref`|String|Pricing preference during the create order process. Valid values are `Force`—Specifies to force pricing during the order ingestion process, `Skip`—Specifies to skip pricing during the order ingestion process, or `System`—Specifies the system to determine whether a pricing calculation is required. The default value is `System`.|Optional|60.0|

## Response Body for POST

[Place Order](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-place-order-output.md)

