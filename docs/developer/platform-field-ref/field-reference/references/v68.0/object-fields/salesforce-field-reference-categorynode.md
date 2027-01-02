---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88ed9c21ad1bdef6ae4642e6cc5fa31502cad22fbc1be1799e4eb0d6fe0cd970
title: CategoryNode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-categorynode.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-categorynode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 472ad5c4542637c84f562fa26d0f1179d05f11cda19dd015a8d7fe838e9b3a04
products:
  - Salesforce Platform
---

# CategoryNode

Represents a tree of Solution categories.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CategoryNode](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_categorynode.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Category Node ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Name|string| |40| | |
|`ParentId`|Parent Category Node ID|reference| |18| | |
|`SortOrder`|Sort Order|int|8| | | |
|`SortStyle`|Subcategory Sort Style|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

