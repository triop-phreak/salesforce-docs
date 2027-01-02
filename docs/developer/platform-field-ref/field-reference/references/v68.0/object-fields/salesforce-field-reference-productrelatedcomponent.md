---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66d1415d8900333fac72ceea90a3612f7175540bbc08a7b0334d5d3e6b8121fd
title: ProductRelatedComponent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productrelatedcomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productrelatedcomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02c7abaf5eee6e88950fe41c38faff0e99d32c84a0aeca492fa38624e67f6923
products:
  - Salesforce Platform
---

# ProductRelatedComponent

Represents a product that is included in a product bundle, a set, or a product and an add-on. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProductRelatedComponent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productrelatedcomponent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChildProductClassificationId`|Product Classification ID|reference| |18| | |
|`ChildProductId`|Product ID|reference| |18| | |
|`ChildProductRole`|Child Product Role|picklist| |255| | |
|`ChildSellingModelId`|Product Selling Model ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DoesBundlePriceIncludeChild`|Price includes component|boolean| | | | |
|`Id`|Product Related Component ID|id| |18| | |
|`IsComponentRequired`|Require this component|boolean| | | | |
|`IsDefaultComponent`|Include component by default|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsQuantityEditable`|Allow quantity changes|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaxQuantity`|Max Quantity|double| | |18|2|
|`MinQuantity`|Min Quantity|double| | |18|2|
|`Name`|Product Related Component Name|string| |255| | |
|`ParentProductId`|Product ID|reference| |18| | |
|`ParentProductRole`|Parent Product Role|picklist| |255| | |
|`ParentSellingModelId`|Product Selling Model ID|reference| |18| | |
|`ProductComponentGroupId`|Product Component Group ID|reference| |18| | |
|`ProductRelationshipTypeId`|Product Relationship Type ID|reference| |18| | |
|`Quantity`|Quantity|double| | |18|2|
|`QuantityScaleMethod`|Quantity Scaling Method|picklist| |255| | |
|`QuoteVisibility`|Quote Visibility|picklist| |255| | |
|`Sequence`|Sequence|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitOfMeasureId`|Unit of Measure ID|reference| |18| | |

