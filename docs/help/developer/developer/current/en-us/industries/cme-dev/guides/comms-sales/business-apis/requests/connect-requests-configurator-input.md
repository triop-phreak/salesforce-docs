---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83f5b9c777ffc194c0832479600c78e23f7fbb19551a5403bf5de8d1df7aaa68
title: Configurator Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-configurator-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-configurator-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d12571d27d437ade58308e6bc930e18e51deeb008414100acf28a75ebfc3431
products:
  - Industry Solutions
---

# Configurator Input

Input representation of the request to modify the product configuration.

## JSON Example

This example shows a sample to initiate a context based on a transaction ID.


```nolang
"configuratorRequest": {
    "transactionLineId": "0QLDE000000IBXw4AO",
    "transactionId": "0Q0xx0000000001GAA",
    "correlationId": "c95246d4-102c-4ecd-a263-f74ac525d1e5",
    "configuratorOptions": {
        "executePricing": true,
        "returnProductCatalogData": true
    },
    "qualificationContext": {
        "accountId": "001xx0000000001AAA",
        "contactId": "003xx00000000D7AAI"
    }
}
```

This example shows a sample to add, update, or delete a node in an existing context.


```nolang
{
    "transactionLineId": "0QLDE000000IBXw4AO",
    "transactionId": "0Q0DE000000ISHJs81",
    "correlationId": "c95246d4-102c-4ecd-a263-f74ac525d1e5",
    "configuratorOptions": {
        "executePricing": true,
        "returnProductCatalogData": true,
        "qualifyAllProductsInTransaction": true,
        "validateProductCatalog": true,
        "validateAmendRenewCancel": true,
        "executeConfigurationRules": true,
        "addDefaultConfiguration": true
    },
    "contextResponseType": "Full",
    "qualificationContext": {
        "accountId": "001xx0000000001AAA",
        "contactId": "003xx00000000D7AAI"
    },
    "transactionContextId": "008d27d7-e004-4906-a949-ee7d7c323c77",
    "addedNodes": [
        {
            "path": ["0Q0DE000000ISHJs81", "sti2_id"],
            "addedObject": {
                "id": "ref_sti2_id",
                "SalesTransactionSource": "sti2_id",
                "PricebookEntry": "01uxx0000000001AAA",
                "ProductSellingModel": "0jPxx0000000001AAA",
                "businessObjectType": "QuoteLineItem",
                "Quantity": 10,
                "UnitPrice": 2.0,
                "Product": "01txx0000000001AAA"
            }
        },
        {
            "path": ["0Q0DE000000ISHJs81", "ref_sti2_id","ref_stir1_id"],
            "addedObject": {
                "id": "ref_stir1_id",
                "businessObjectType": "QuoteLineItemRelationship",
                "MainItem": "0QLDE000000IBXw4AO",
                "AssociatedItem": "ref_sti2_id",
                "ProductRelatedComponent": "0dSxx0000000001AAA",
                "ProductRelationshipType": "0yoxx0000000001AAA",
                "AssociatedItemPricing": "IncludedInBundlePrice"
                
            }
        }
    ],
    "updatedNodes": [
        {
            "path": ["0Q0DE000000ISHJs81", "0QLDE000000IBXw4AO"],
            "updatedAttributes": {
                "Quantity": 5
            }
        }
    ],
    "deletedNodes": [
        {
            "path": ["0Q0DE000000ISHJs81", "0QLDE000000IBXw4AO"]
        }
    ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`added​Nodes`|[Configurator Added Node Input](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-configurator-added-node-input.md)[]|List of added context nodes that’s passed to the product configurator.|Optional|60.0|
|`configurator​Options`|[Configurator Options Input](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-configurator-options-input.md)[]|Options to pass to the configurator.|Optional|60.0|
|`context​ResponseType`|String|Specifies the type of transaction context response. Valid values are:<br/><ul><li>`Delta`—Returns the sales transaction items that are added or updated.</li><li>`Full`—Returns all sales transaction items in a transaction.</li><li>`None`—Returns empty transaction context response.</li><li>`Product`—Returns the sales transaction items related to the product that's being configured.</li></ul>|Required for large sales transactions with more than 1000 line items and less than 15K line items.|65.0|
|`correlation​Id`|String|ID that’s specified for traceability of logs.|Optional|60.0|
|`deleted​Nodes`|[Configurator Deleted Node Input](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-configurator-deleted-node-input.md)[]|List of deleted context nodes that’s passed to the product configurator.|Optional|60.0|
|`qualification​Context`|[User Context Input](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-configurator-user-context-input.md)[]|Details such as account ID, contact ID, and context ID that are used for executing qualification rules.|Optional|60.0|
|`transaction​ContextId`|String|ID of the transaction context.|Optional|60.0|
|`transaction​Id`|String|ID of the sales transaction that’s being configured such as a quote or an order.|Required|60.0|
|`transaction​LineId`|String|ID of the top-level line item that’s being configured.|Optional|60.0|
|`updated​Nodes`|[Configurator Updated Node Input](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-configurator-updated-node-input.md)[]|List of updated context nodes that’s passed to the product configurator.|Optional|60.0|

