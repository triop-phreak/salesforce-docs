---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1f78abfd0c20be828fd0e08460570a723f48eacee3d1c9b638b4f9e38f9516b
title: SalesWorkQueueSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-salesworkqueuesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-salesworkqueuesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d94530f4e54e009efb5a7f193634d70bd55b97ea382e22281e1d84ee8af9911
products:
  - Salesforce Platform
---

# SalesWorkQueueSettings

Represents settings used to customize work queue options for third-party scoring. Third-party scoring enables custom number fields on person accounts, contacts, and leads. You must be a Sales Engagement customer to update this object. Previously, you could only use the Einstein Intelligence Score for third-party scoring. Available starting in Version 47.0.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SalesWorkQueueSettings](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_salesworkqueuesettings.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FeatureName`|Feature Name|string| |75| | |
|`Id`|Sales Work Queue Setting ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetEntity`|Custom Object Definition ID|picklist| |255| | |
|`TargetField`|Custom Field Definition ID|picklist| |255| | |

