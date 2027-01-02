---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 217a665ace942b45b3fd59390821f45c25750185a285d41a443b6c02935a8fdc
title: EmailDomainFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-emaildomainfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-emaildomainfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56965b21e34d32f18f3d253c9f75d1a10f294deff31398d4b0c1d2c1b7f96b63
products:
  - Salesforce Platform
---

# EmailDomainFilter

Represents a filter that determines whether an email relay is restricted to a specific list of domains. This object is available in API version 43.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EmailDomainFilter](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_emaildomainfilter.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmailRelayId`|Email Relay ID|reference| |18| | |
|`FromDomain`|Sender Domain|textarea| |4000| | |
|`Id`|Email Domain Filter ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PriorityNumber`|Priority|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ToDomain`|Recipient Domain|textarea| |4000| | |

