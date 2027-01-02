---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f440a38db0b3159f7f5cec0ceeafc73b02ddab5c84d3fff4280355f8ae13ddf
title: "Product Configurator Business API: Include the Attribute Developer Name When Creating or Updating Attributes"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-best-practice-attribute-name.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-attribute-name.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5de1077b31a67575799db53535f0ab04184c5438a024fa414c69e726681648e
products:
  - Revenue Cloud
---

# Product Configurator Business API: Include the Attribute Developer Name When Creating or Updating Attributes

When a constraint model is active, include the attribute developer name in Product Configurator Business API requests that create or update a product attribute.

When a constraint model is active, Product Configurator Business API requests that create or update a product attribute must include `AttributeName` in the payload. Set `AttributeName` to the attribute’s developer name. The constraint engine matches that value to the attribute name defined in the CML model, which is the CML variable name.

When you import a product attribute from Product Catalog Management (PCM) into CML, the variable name is the attribute’s developer name. For the engine to apply the value in the request, `AttributeName` must match that CML variable name. `AttributeKey` doesn’t replace `AttributeName`.

When the payload includes a matching `AttributeName`, the engine uses the submitted attribute value. When the payload omits `AttributeName`, the engine can’t match the input to a CML variable and applies the default attribute value defined in CML.

This `addedNodes` payload creates an order item attribute without `AttributeName`. The engine applies the CML default for that attribute instead of `"true"`.



```nolang
{
    "path": [
        "801WI00001Q5fN0YAJ",
        "ref_Assoc1Line",
        "ref_Assoc1LineAttrAssoc"
    ],
    "addedObject": {
        "id": "ref_Assoc1LineAttrAssoc",
        "SalesTransactionItemAttrParent": "ref_Assoc1Line",
        "ParentReference": "ref_Assoc1Line",
        "AttributeKey": "0tjWI0000000I6cYAE",
        "AttributeValue": "true",
        "businessObjectType": "OrderItemAttribute"
    }
}
```

This payload includes `AttributeName` set to `Associate`, which matches the CML variable. The engine applies `"true"`.



```nolang
{
    "path": [
        "801WI00001Q5fN0YAJ",
        "ref_Assoc1RV",
        "ref_Assoc1RVAssocAttr"
    ],
    "addedObject": {
        "id": "ref_Assoc1RVAssocAttr",
        "AttributeName": "Associate",
        "SalesTransactionItemAttrParent": "ref_Assoc1RV",
        "ParentReference": "ref_Assoc1RV",
        "AttributeKey": "0tjWI0000000I6cYAE",
        "AttributeValue": "true",
        "businessObjectType": "OrderItemAttribute"
    }
}
```

For a picklist attribute, include `AttributeName` with the same developer-name match, plus `AttributeValue` and `AttributePicklistValue`.



```nolang
{
    "path": [
        "801WI00001Q5fN0YAJ",
        "ref_Assoc1RV",
        "ref_Assoc1RVLengthAttr"
    ],
    "addedObject": {
        "id": "ref_Assoc1RVLengthAttr",
        "AttributeName": "RV_Trailer",
        "SalesTransactionItemAttrParent": "ref_Assoc1RV",
        "ParentReference": "ref_Assoc1RV",
        "AttributeKey": "0tjWI0000000I6bYAE",
        "AttributeValue": "Upto 33 Ft and longer",
        "AttributePicklistValue": "0v6WI0000000DuxYAE",
        "businessObjectType": "OrderItemAttribute"
    }
}
```

Include `AttributeName` the same way in `updatedNodes` when you update an existing attribute. On a quote, use `businessObjectType` `QuoteLineItemAttribute` and the same `AttributeName` requirement.

For how the engine chooses a default when no matching payload value is present, see [defaultValue Annotation](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-annotation-example-defaultvalue.md).
