---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b963d65f9b1419fd3e534d520b43849fb99be0ddfd263e93a95444ede4ca4f05
title: OpportunityStage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-opportunitystage.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-opportunitystage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 446c5be07d70c0d735568ec6337c0f9355e49f2381d2253c63c0eaa2cee5a267
products:
  - Salesforce Platform
---

# OpportunityStage

Represents the stage of an Opportunity in the sales pipeline, such as New Lead, Negotiating, Pending, Closed, and so on.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OpportunityStage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunitystage.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|API Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DefaultProbability`|Probability (%)|percent| | |3|0|
|`Description`|Description|string| |255| | |
|`ForecastCategory`|Forecast Category|picklist| |40| | |
|`ForecastCategoryName`|Forecast Category Name|picklist| |255| | |
|`Id`|Opportunity Stage ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsClosed`|Closed|boolean| | | | |
|`IsWon`|Won|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Master Label|string| |255| | |
|`SortOrder`|Sort Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

