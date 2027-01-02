---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15eb000f4ac4a691efacbcc6a4005fd682b1515fb666cd9b97d89ebfeb2ab41a
title: WorkAccess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-workaccess.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-workaccess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32e02a03ce7f8c1473cc9ba4dd7207afc0d2d92304f3a11f92744ae7ac705970
products:
  - Salesforce Platform
---

# WorkAccess

Used to grant or restrict user access to give badge definitions. Each badge definition record must have one WorkAccess record.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WorkAccess](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workaccess.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessType`|Work Access type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Access ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentId`|Badge ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## WorkAccessShare

Used to control Givers of WorkBadgeDefinition records.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WorkAccessShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workaccessshare.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

