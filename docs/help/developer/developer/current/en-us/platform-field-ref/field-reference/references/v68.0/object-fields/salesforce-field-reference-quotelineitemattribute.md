---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8bd71adef77c422d04ac57ee94a1ad1d0889b1e90552fd2711d00318bc4baf4
title: QuoteLineItemAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-quotelineitemattribute.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-quotelineitemattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3df95cd3bab7e0c696b095cbd1123d58cc0e0f6a9b9a6a5a71a5d70cb67e53d0
products:
  - Salesforce Platform
---

# QuoteLineItemAttribute

Represents a virtual object that stores an attribute specified for a quote line item. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see QuoteLineItemAttribute in the *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AttributeDefinitionId`|Attribute Definition ID|reference| |18| | |
|`AttributeName`|Name|string| |255| | |
|`AttributePicklistValueId`|Attribute Picklist Value ID|reference| |18| | |
|`AttributeValue`|Value|string| |255| | |
|`CreatedById`|User ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalId`|External ID|string| |255| | |
|`Id`|Quote Line Item Attribute ID|id| |18| | |
|`IsPriceImpacting`|Is Price Impacting|boolean| | | | |
|`LastModifiedById`|User ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`QuoteLineItemId`|Quote Line Item ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

