---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22c35681ddcb32eff39e07f16d037b229763e5f013bbf50f2e8bcd7df58c73a1
title: FulfillmentLineAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfillmentlineattribute.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfillmentlineattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8620814ca177d272569abfe24ea633e64347e627faf383129658580df3ebb885
products:
  - Salesforce Platform
---

# FulfillmentLineAttribute

Represents an attribute of a fulfillment order line. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FulfillmentLineAttribute in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AttributeDefinitionId`|Attribute Definition ID|reference| |18| | |
|`AttributeName`|Attribute Name|string| |255| | |
|`AttributePicklistValueId`|Attribute Picklist Value ID|reference| |18| | |
|`AttributeValue`|Attribute Value|string| |255| | |
|`CreatedById`|User ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalId`|External ID|string| |255| | |
|`FulfillmentOrderLineItemId`|Fulfillment Order Product ID|reference| |18| | |
|`Id`|Fulfillment Line Attribute ID|id| |18| | |
|`LastModifiedById`|User ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |

