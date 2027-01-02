---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d979d487f7331fbe8195d1f05247fa330cf2a6a98926296a3fee5195248fdec1
title: MsgChannelUsageExternalOrg
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-msgchannelusageexternalorg.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-msgchannelusageexternalorg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3c0ffb5c683b07c3a85103d8fb54f6a140333138d0dc3b973c170e519fb0dd4
products:
  - Salesforce Platform
---

# MsgChannelUsageExternalOrg

Represents the Enterprise ID (EID) and Business Unit (MID) for Marketing Cloud connections in a Unified Messaging channel. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MsgChannelUsageExternalOrg](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_msgchannelusageexternalorg.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalOrgIdentifier`|External Organization Identifier|string| |255| | |
|`ExternalSubOrgIdentifier`|External Sub Organization Identifier|string| |255| | |
|`Id`|Messaging Channel Usage External Org ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Modified On|datetime| | | | |
|`MessagingChannelUsageId`|Messaging Channel Usage ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

