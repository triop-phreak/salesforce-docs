---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8962557be1c46b4b61b882db1610cc7ca4e2af2d9a94d0beb9a921fcb521b075
title: Configurator Product Related Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-configurator-product-related-component-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-configurator-product-related-component-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6eaf44ba55b2a4310640626ec106e02ef114c5a51543c1f32693160d68696794
products:
  - Industry Solutions
---

# Configurator Product Related Component

Output representation of the product related component in a product configuration.

## JSON Example


```nolang

         "productRelatedComponent": {
           "childProductId": "01txx0000006jmWAAQ",
           "childSellingModelId": "0jPxx000000004rEAA",
           "doesBundlePriceIncludeChild": true,
           "id": "0dSxx000000001dEAA",
           "isComponentRequired": false,
           "isDefaultComponent": false,
           "isQuantityEditable": false,
           "parentProductId": "01txx0000006jkuAAA",
           "parentSellingModelId": "0jPxx000000004rEAA",
           "productComponentGroupId": "0y7xx000000001dAAA",
           "productRelationshipTypeId": "0yoxx00000001IfAAI",
           "quantity": 1,
           "quantityScaleMethod": "Proportional",
           "quoteVisibility": "Quote Document Only"
         }
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`child​ProductId`|String|ID of the child product in the bundle.|Small, 60.0|60.0|
|`child​Selling​ModelId`|String|ID of the child product selling model record.|Small, 60.0|60.0|
|`doesBundle​Price​IncludeChild`|Boolean|Indicates whether the price of the bundle includes the child product (`true`) or not (`false`).|Small, 60.0|60.0|
|`id`|String|ID of the product related component.|Small, 60.0|60.0|
|`isComponent​Required`|Boolean|Indicates whether the component is required in the bundle (`true`) or not (`false`).|Small, 60.0|60.0|
|`isDefault​Component`|Boolean|Indicates whether to select the component in the bundle group by default (`true`) or not (`false`).|Small, 60.0|60.0|
|`isQuantity​Editable`|Boolean|Indicates whether to allow changes to the quantity of the component in the bundle (`true`) or not (`false`).|Small, 60.0|60.0|
|`max​Quantity`|Double|Maximum quantity of the product in the opportunity, quote, or order line item.|Small, 60.0|60.0|
|`min​Quantity`|Double|Minimum quantity of the product in the opportunity, quote, or order line item.|Small, 60.0|60.0|
|`parent​ProductId`|String|ID of the parent product.|Small, 60.0|60.0|
|`parent​Selling​ModelId`|String|ID of the parent product selling model record.|Small, 60.0|60.0|
|`product​Classification​Id`|String|ID of the product classification record.|Small, 60.0|60.0|
|`product​Component​GroupId`|String|ID of the product component group.|Small, 60.0|60.0|
|`product​Relationship​TypeId`|String|ID of the product relationship type record.|Small, 60.0|60.0|
|`quantity`|Double|Quantity of the child products.|Small, 60.0|60.0|
|`quantity​Scale​Method`|String|Method to scale the quantity of the child product in relation to the quantity of the parent. Valid values are:<br/><ul><li>`Constant`</li><li>`Proportional`</li></ul>|Small, 60.0|60.0|
|`quote​Visibility`|String|Specifies whether a quote line item must be shown on the transaction line editor or quote document. Valid values are:<br/><ul><li>`Always`</li><li>`Transaction Line Editor Only`—Specifies whether to show a quote line item on quote editor only.</li><li>`Quote Document Only`—Specifies whether to show a quote line item on quote proposal only.</li><li>`Never`</li></ul><br/>The API returns this property only if the CoreCPQ permission set is available.|Small, 64.0|64.0|
|`sequence`|Integer|Order in which the child products are displayed.|Small, 60.0|60.0|

