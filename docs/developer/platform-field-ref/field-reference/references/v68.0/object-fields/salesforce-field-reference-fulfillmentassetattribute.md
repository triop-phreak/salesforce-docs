---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4290706c115c679519b81c7f738f41e0fcbcd0158bc60cb4abceb36fe37bf527
title: FulfillmentAssetAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfillmentassetattribute.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfillmentassetattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9f231c11f022f0ab4bceaac5744c2084aa373a2e38da571c3b603b534b64aa7
products:
  - Salesforce Platform
---

# FulfillmentAssetAttribute

Represents an attribute of a fulfillment asset. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FulfillmentAssetAttribute in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AttributeDefinitionId`|Attribute Definition ID|reference| |18| | |
|`AttributeName`|Attribute Name|string| |255| | |
|`AttributePicklistValueId`|Attribute Picklist Value ID|reference| |18| | |
|`AttributeValue`|Attribute Value|string| |255| | |
|`CreatedById`|User ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalId`|External ID|string| |255| | |
|`FulfillmentAssetId`|Fulfillment Asset ID|reference| |18| | |
|`Id`|Fulfillment Asset Attribute ID|id| |18| | |
|`LastModifiedById`|User ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |

