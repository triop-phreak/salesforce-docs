---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7826452263bb893a807ee2b8a72b9d2be8f5fab66c5e0a30942cb147c7cb059
title: Configurator Updated Node Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/requests/connect-requests-configurator-updated-node-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configurator-updated-node-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e777a019f45f27c27149a21c5c9bac93fe8a443082aca872f1d7b32b22b13ddd
products:
  - Revenue Cloud
---

# Configurator Updated Node Input

Input representation of the nodes to be updated in a product configuration.

## JSON Example

This example updates a field on an already-added sales transaction item. The path uses the persistent Salesforce record ID, not a `ref_*` reference. Only include the changed fields in `updatedAttributes`.


```nolang
{
  "updatedNodes": [
    {
      "path": ["801xx0000000001AAA", "802xx0000000001AAA"],
      "updatedAttributes": {
        "businessObjectType": "OrderItem",
        "Quantity": 5
      }
    }
  ]
}
```

This example updates an attribute value on an already-added sales transaction item attribute. The path uses the persistent attribute record ID. Only include the changed fields in `updatedAttributes`. When a constraint model is active, include `AttributeName` and set it to the attribute’s developer name.


```nolang
{
  "updatedNodes": [
    {
      "path": ["801xx0000000001AAA", "802xx0000000001AAA", "0AZxx0000000001AAA"],
      "updatedAttributes": {
        "businessObjectType": "OrderItemAttribute",
        "AttributeName": "Length",
        "AttributeValue": "10",
        "AttributePicklistValue": null
      }
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`path`|String[]|Path to the node that’s being updated.|Required|60.0|
|`updated​Attributes`|Map\<String, Object>|Details of the object that’s being updated. This property supports fields of objects from the Sales Transaction context definition, including custom objects and fields in your extended context definition. When you update an `OrderItemAttribute` or `QuoteLineItemAttribute` node and a constraint model is active, include `AttributeName` and set it to the product attribute’s developer name. For matching behavior and default fallback, see [Configurator API: Include the Attribute Developer Name When Creating or Updating Attributes](https://developer.salesforce.com/docs/revenue/constraint-modeling-language/cml-best-practice-attribute-name.md).|Required|60.0|

