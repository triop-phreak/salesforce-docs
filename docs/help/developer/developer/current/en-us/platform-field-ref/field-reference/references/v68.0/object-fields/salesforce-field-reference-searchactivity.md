---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c2f9b89128c7dd31b2181c7f419db5806ea4b395eaeb75e8f3b036362b5207b
title: SearchActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-searchactivity.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-searchactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec305a9581e1599cfa5883094890bba15e3dab4583d7d29082ef9f0483d11a6b
products:
  - Salesforce Platform
---

# SearchActivity

Represents search activity on a Knowledge article. Also known as KnowledgeSearchActivity. This object is available in API version 38.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SearchActivity](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_searchactivity.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AvgNumResults`|Number of Results|double| | |18|4|
|`ClickRank`|Average Click Rank|double| | |18|4|
|`ClickedRecordId`|Clicked Article ID|reference| |18| | |
|`ClickedRecordName`|Clicked Article Title|string| |255| | |
|`CountQueries`|Number of Searches|int|9| | | |
|`CountUsers`|Number of Users|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Knowledge Search Activity Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`KbChannel`|Channel|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Search Activity Name|string| |255| | |
|`Period`|Duration|picklist| |255| | |
|`QueryDate`|Search Date|date| | | | |
|`QueryLanguage`|Language|picklist| |255| | |
|`SearchTerm`|Search Term|string| |100| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

