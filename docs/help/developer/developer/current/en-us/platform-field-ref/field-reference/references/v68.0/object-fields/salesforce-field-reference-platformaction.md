---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38cbdb62b97f0464ccffdbc6ff5c24c73b021a83461afc85502aa67f5b4d95f9
title: PlatformAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-platformaction.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-platformaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d77f785cdef34a4a3fc47cdfacf08c0ad954d0bbc860bafd69c00af5960fa29
products:
  - Salesforce Platform
---

# PlatformAction

PlatformAction is a virtual read-only object. It enables you to query for actions displayed in the UI, given a user, a context, device format, and a record ID. Examples include standard and custom buttons, quick actions, and productivity actions.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PlatformAction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_platformaction.htm) in the *Actions Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionListContext`|Action List Context|picklist| |255| | |
|`ActionTarget`|Action Target|textarea| |2048| | |
|`ActionTargetType`|Action Target Type|picklist| |255| | |
|`ApiName`|API Name|string| |255| | |
|`Category`|Category|picklist| |255| | |
|`ConfirmationMessage`|Confirmation Message|string| |255| | |
|`DeviceFormat`|Device Format|picklist| |255| | |
|`ExternalId`|Platform Action ID|string| |255| | |
|`GroupId`|Group ID|reference| |18| | |
|`IconContentType`|Icon Content Type|string| |255| | |
|`IconHeight`|Icon Height|int|9| | | |
|`IconUrl`|Icon URL|url| |255| | |
|`IconWidth`|Icon Width|int|9| | | |
|`Id`|Not used ID|id| |18| | |
|`InvocationStatus`|Invocation Status|picklist| |255| | |
|`InvokedByUserId`|User ID|reference| |18| | |
|`IsGroupDefault`|Is Group Default|boolean| | | | |
|`IsMassAction`|Is Mass Action|boolean| | | | |
|`Label`|Label|string| |255| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OpenType`|Open Type|picklist| |255| | |
|`PrimaryColor`|Primary Color|string| |255| | |
|`RelatedListRecordId`|Related List Record ID|string| |255| | |
|`RelatedSourceEntity`|Related Source Entity|string| |255| | |
|`RetrievalMode`|Retrieval Mode|picklist| |255| | |
|`Section`|Section|picklist| |255| | |
|`SourceEntity`|Source Entity|string| |255| | |
|`Subtype`|Subtype|string| |255| | |
|`TargetObject`|Target Object|string| |255| | |
|`TargetUrl`|Target URL|string| |2048| | |
|`Type`|Type|picklist| |255| | |

