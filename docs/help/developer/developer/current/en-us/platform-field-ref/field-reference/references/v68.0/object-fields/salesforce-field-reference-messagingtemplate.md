---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fca78be46a6e79196d8b6db39e9c10e77cd1f8e1b026a44b5f8d85c5ca54bfb
title: MessagingTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-messagingtemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-messagingtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6367a8024c366a3417ba4c666822754ba6522a36c11b87ddadacfa8619b5a049
products:
  - Salesforce Platform
---

# MessagingTemplate

Represents a Messaging template used to send pre-formatted messages. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MessagingTemplate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingtemplate.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |4000| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`Id`|Messaging Template ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Template Name|string| |80| | |
|`Message`|Message|textarea| |4000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

