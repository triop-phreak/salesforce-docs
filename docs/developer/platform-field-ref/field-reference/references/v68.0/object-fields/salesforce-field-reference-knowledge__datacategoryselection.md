---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9376c777ec637c1cef3648a227a6a4da115696a49902f219b31be0eca15cd7f9
title: Knowledge__DataCategorySelection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-knowledge__datacategoryselection.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-knowledge__datacategoryselection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 130476d4bd9ba7ccd1397f36f6d0f6df92fa6df989b18e4d3097aad57c74a293
products:
  - Salesforce Platform
---

# Knowledge__DataCategorySelection

Represents a data category that classifies an article. This object is available in API version 39.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Knowledge__DataCategorySelection](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledge__datacategoryselection.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataCategoryGroupName`|Selected Data Category Group's Developer Name|datacategorygroupreference|0|80|0|0|
|`DataCategoryName`|Selected Data Category's Developer Name|datacategorygroupreference|0|80|0|0|
|`Id`|Entity Data Category Selection ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`ParentId`|Knowledge Article Version ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

