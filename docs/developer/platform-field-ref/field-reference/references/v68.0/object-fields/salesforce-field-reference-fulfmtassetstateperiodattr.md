---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c8ed6714107bedfb75e6198959fcf499c0c9c3881a2a88cb9b938c704aec5ee
title: FulfmtAssetStatePeriodAttr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfmtassetstateperiodattr.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfmtassetstateperiodattr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a596640437c37da1437d10ae838db4a428b5e66d45e96467d3fca59af193eb96
products:
  - Salesforce Platform
---

# FulfmtAssetStatePeriodAttr

Represents the key-value pair of a fulfillment asset attribute applicable during a specific asset state period. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FulfmtAssetStatePeriodAttr in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AttributeDefinitionId`|Attribute Definition ID|reference| |18| | |
|`AttributeName`|Attribute Name|string| |255| | |
|`AttributePicklistValueId`|Attribute Picklist Value ID|reference| |18| | |
|`AttributeValue`|Attribute Value|string| |255| | |
|`CreatedById`|User ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalId`|External Id|string| |255| | |
|`FulfillmentAssetStatePeriodId`|Fulfillment Asset State Period ID|reference| |18| | |
|`Id`|Fulfillment Asset State Period Attribute ID|id| |18| | |
|`LastModifiedById`|User ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |

