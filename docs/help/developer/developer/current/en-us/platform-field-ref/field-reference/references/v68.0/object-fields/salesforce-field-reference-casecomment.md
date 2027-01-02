---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8715837ab3e9d52766d0e9f372ac0fb74c69dd3df3cd0e36f1601d49d629660
title: CaseComment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-casecomment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-casecomment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efbdaa60ff06a8e147aeee80a12b89c6ef51c1a1165d05449f81175c8f45e102
products:
  - Salesforce Platform
---

# CaseComment

Represents a comment that provides additional information about the associated Case.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CaseComment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_casecomment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CommentBody`|Body|textarea| |4000| | |
|`CommentBodyRichtext`|Rich-Text Body|textarea| |131072| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Case Comment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPublished`|Published|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

