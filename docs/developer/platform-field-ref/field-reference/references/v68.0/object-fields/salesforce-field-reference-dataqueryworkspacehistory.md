---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 796cb8fc80270871a929988e7298fa4d426ba84dc6d37e0771ebe405c97d52d2
title: DataQueryWorkspaceHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-dataqueryworkspacehistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-dataqueryworkspacehistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 902b666fbaa9c0d719a6ec06d8bae6490352c50efd767006fc44f6ad805d3206
products:
  - Salesforce Platform
---

# DataQueryWorkspaceHistory

History for tracked fields of DataQueryWorkspace.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataQueryWorkspaceId`|Query Workspace Id Data Query Workspace ID|reference| |18| | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Query Editor History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

