---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a20dab9fbef83b3349ea1c7d11710d6a4336aaf21d2f768a4418931e9b85bb6
title: Folder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-folder.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-folder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7e8a5141540e75ff8d4332fdc4f913e69f3d6ac1c48311f64948d76cd0a7b50
products:
  - Salesforce Platform
---

# Folder

Represents a repository for a Dashboard, Document, EmailTemplate, Macro, QuickText, or Report. Only one type of item can be contained in a folder.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Folder](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_folder.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessType`|Access Type|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Folder Unique Name|string| |80| | |
|`Id`|Folder ID|id| |18| | |
|`IsReadonly`|Read Only|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |40| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`ParentId`|Folder ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |40| | |

