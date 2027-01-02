---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a95d4c31ce89274490c7103632ed7c2c0054c9ad5773c02b8a9130e95ded8416
title: Calendar
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-calendar.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-calendar.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e34b8da70e1a4acad1241de4c3a40a6fa1e0befab0a05bf53b15ea6a30c66df1
products:
  - Salesforce Platform
---

# Calendar

Represents a calendar. This can be a default user calendar, public calendar, resource calendar, or holiday calendar. This object is available in API version 45.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Calendar](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_calendar.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Calendar ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Calendar Name|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Calendar Type|picklist| |40| | |
|`UserId`|User ID|reference| |18| | |

