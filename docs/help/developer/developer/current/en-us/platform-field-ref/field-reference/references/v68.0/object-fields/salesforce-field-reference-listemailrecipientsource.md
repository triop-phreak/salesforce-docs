---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d6573de5405ccb92898c01e30169bca1c1b56a99f6b1e0c2affab1a99d7fe23
title: ListEmailRecipientSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-listemailrecipientsource.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-listemailrecipientsource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1af387c48383fc3456e62abb0b4098c6f3f80ebf1f240fa42c79925d9946e5c7
products:
  - Salesforce Platform
---

# ListEmailRecipientSource

For a list email in Salesforce, represents the dynamically defined sources of recipient email addresses. Each record represents a link to a single list view or campaign that is examined when the list email is sent. Has a one-to-many relationship with ListEmail. This object is available in API version 41.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ListEmailRecipientSource](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_listemailrecipientsource.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|List Email Recipient Source ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ListEmailId`|List Email ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`SourceListId`|SourceList ID|reference| |18| | |
|`SourceType`|Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

