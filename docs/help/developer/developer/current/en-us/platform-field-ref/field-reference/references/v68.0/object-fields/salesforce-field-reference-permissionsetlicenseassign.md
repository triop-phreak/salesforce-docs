---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08f199f880b81b17b39272256ae79063a6bc5b88e797425f85b5855ef45f753a
title: PermissionSetLicenseAssign
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-permissionsetlicenseassign.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-permissionsetlicenseassign.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e661d00bcc0c92c64c9fb40f1089488ac71c8df60df869ccd7a4d823d036eb2
products:
  - Salesforce Platform
---

# PermissionSetLicenseAssign

Represents the association between a User and a PermissionSetLicense. This object is available in API version 29.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PermissionSetLicenseAssign](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_permissionsetlicenseassign.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssigneeId`|User ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Permission Set License Assignment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PermissionSetLicenseId`|Permission Set License ID|reference| |18| | |
|`SystemModstamp`|Date Assigned|datetime| | | | |

