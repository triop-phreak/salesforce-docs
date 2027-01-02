---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 811b4af80c888e46c40419417cb0b1fdb5359fcac821c5f5b3c7efdca035d834
title: Configurator Add Nodes (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/resources/connect-resources-add-nodes.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-add-nodes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01c21727f671aee146ee1e2ba3e9ddb6cbf2aac7146d990d3b3bafbef786888b
products:
  - Revenue Cloud
---

# Configurator Add Nodes (POST)

Add a node to the context through the runtime system without using the Salesforce user interface.

## Resource


```nolang
/connect/cpq/configurator/actions/add-nodes
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/cpq/configurator/actions/add-nodes
```

## Available Version

60.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "configuratorOptions": {
    "executePricing": true,
    "returnProductCatalogData": true,
    "qualifyAllProductsInTransaction": true,
    "validateProductCatalog": true,
    "validateAmendRenewCancel": true,
    "executeConfigurationRules": true,
    "addDefaultConfiguration": true
  },
  "qualificationContext": {
    "accountId": "001xx0000000001AAA",
    "contactId": "003xx00000000D7AAI"
  },
  "contextId": "008d27d7-e004-4906-a949-ee7d7c323c77",
  "addedNodes": [
    {
      "path": [
        "0Q0xx0000004EvcCAE",
        "ref_d3a3f8d2_e031_4517_ae28_69ce16cb6589"
      ],
      "addedObject": {
        "id": "ref_d3a3f8d2_e031_4517_ae28_69ce16cb6589",
        "SalesTransactionItemSource": "ref_d3a3f8d2_e031_4517_ae28_69ce16cb6589",
        "SalesTransactionItemParent": "0Q0xx0000004EvcCAE",
        "PricebookEntry": "01uxx00000090VuAAI",
        "ProductSellingModel": "0jPxx00000001KHEAY",
        "UnitPrice": 15.26,
        "Quantity": 1,
        "Product": "01txx0000006lfHAAQ",
        "businessObjectType": "QuoteLineItem"
      }
    },
    {
      "path": [
        "0Q0xx0000004EvcCAE",
        "ref_d3a3f8d2_e031_4517_ae28_69ce16cb6589",
        "ref_d85b036d_d305_4bb6_aba8_a1dff645a664"
      ],
      "addedObject": {
        "id": "ref_d85b036d_d305_4bb6_aba8_a1dff645a664",
        "MainItem": "0QLxx0000004QdRGAU",
        "AssociatedItem": "ref_d3a3f8d2_e031_4517_ae28_69ce16cb6589",
        "ProductRelatedComponent": "0dSxx00000001p6EAA",
        "ProductRelationshipType": null,
        "AssociatedItemPricing": "NotIncludedInBundlePrice",
        "AssociatedQuantScaleMethod": "Proportional",
        "businessObjectType": "QuoteLineRelationship"
      }
    }
  ]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`added​Nodes`|[Configurator Added Node Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configurator-added-node-input.md)[]|List of the nodes to be added.|Required|60.0|
|`configurator​Options`|[Configurator Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configurator-options-input.md)|List of the configuration options to execute.|Optional|60.0|
|`context​Id`|String|ID of the context object that’s being considered.|Required|60.0|
|`qualification​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configurator-user-context-input.md)|Context details that are used for the qualification rules.|Optional|60.0|

## Response Body for POST

[Configurator Add Nodes](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-add-nodes-configurator-output.md)

