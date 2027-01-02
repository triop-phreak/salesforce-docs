---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a5f1ed1cd73e5b6ec01a4ce07848823a4466957ad85e24405c3e8f12610881a
title: QuestionDataCategorySelection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-questiondatacategoryselection.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-questiondatacategoryselection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d671314c871b8b0f06a9714e992aaa41bf3f8bbcaafb074f0fc249a66e629c8f
products:
  - Salesforce Platform
---

# QuestionDataCategorySelection

A data category selection represents a data category that classifies a question.

For more information, see QuestionDataCategorySelection in the *Object Reference for Salesforce and Lightning Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataCategoryGroupName`|Selected Data Category Group's Developer Name|datacategorygroupreference|0|80|0|0|
|`DataCategoryName`|Selected Data Category's Developer Name|datacategorygroupreference|0|80|0|0|
|`Id`|Entity Data Category Selection ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`ParentId`|Question ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

