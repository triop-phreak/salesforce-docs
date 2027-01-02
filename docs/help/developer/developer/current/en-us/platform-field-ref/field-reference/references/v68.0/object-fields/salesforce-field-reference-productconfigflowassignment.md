---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c17257bbc9c8d331ecddd1f071dc738ecccb3c65a810686f4e99a1c07de32fc
title: ProductConfigFlowAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productconfigflowassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productconfigflowassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 411d8df5fe5fcf6fd123f9a4dc48c9f3a72c3ae006cc86d51727216b6925fb06
products:
  - Salesforce Platform
---

# ProductConfigFlowAssignment

A junction object that represents the many-to-many relationship between Product Configuration Flow, Product, and Product Classification. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProductConfigFlowAssignment in the *Product Configurator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssignmentType`|Assignment Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Product Configuration Flow Assignment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ProductClassificationId`|Product Classification ID|reference| |18| | |
|`ProductConfigurationFlowId`|Product Configuration Flow ID|reference| |18| | |
|`ProductId`|Product ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

