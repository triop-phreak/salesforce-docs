---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 704149d41c4e8d00c0ebeb64b87daca0b28d607f7b44f02c080f833a9cc0eda5
title: CustomNotificationType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-customnotificationtype.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-customnotificationtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a19f83c9d14f9abf46296ea55f3099bf19752b79ef109f413157597561d39e4
products:
  - Salesforce Platform
---

# CustomNotificationType

Stores information about custom notification types. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CustomNotificationType](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_customnotificationtype.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomNotifTypeName`|Name|string| |80| | |
|`Description`|Description|textarea| |255| | |
|`Desktop`|Desktop|boolean| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Custom Notification Type ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSlack`|Slack|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`Mobile`|Mobile|boolean| | | | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

