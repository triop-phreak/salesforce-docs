---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba3bc6687d4fc3bdeee66ce0d3ff16c950b07841e3acaf3c3fa51b95037460c3
title: RecentFieldChange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-recentfieldchange.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-recentfieldchange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f81be811a8c066fc95a961aff54dc1c34bae31e8e45be4a0ce944c7c5e3d6231
products:
  - Salesforce Platform
---

# RecentFieldChange

Use this virtual object to see how an opportunity has changed in the past seven days. Learn the previous value of a field, who made the change, and when the change was made. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [RecentFieldChange](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_recentfieldchange.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChangeDate`|Change Date|datetime| | | | |
|`FieldName`|Field Name|string| |255| | |
|`Id`|Recent Change ID|id| |18| | |
|`ParentId`|Opportunity ID|reference| |18| | |
|`PreviousCurrencyValue`|Previous Currency Value|currency| | |18|2|
|`PreviousDateOnlyValue`|Previous Date Only Value|date| | | | |
|`PreviousNumberValue`|Previous Number Value|double| | |18|2|
|`PreviousTextValue`|Previous Text Value|string| |255| | |
|`ValueChangedById`|User ID|reference| |18| | |

