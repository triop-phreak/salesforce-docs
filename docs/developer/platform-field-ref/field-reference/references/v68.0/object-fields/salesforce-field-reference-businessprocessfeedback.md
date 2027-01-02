---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 213991d372ef58d8fd96939a8938c02caa78a2ddc3627f1ec37e10b225c54710
title: BusinessProcessFeedback
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-businessprocessfeedback.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-businessprocessfeedback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 081824d26c51ac4c77539da906fa7786a6b13ed892d5847cdf853f4a1661946f
products:
  - Salesforce Platform
---

# BusinessProcessFeedback

Setup object that stores information about the survey and the question associated with each stage in a customer lifecycle map. Customer lifecycle maps are used to track the scores provided by customers across their lifecycle using Salesforce Surveys. This object is reserved for internal use, and is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [BusinessProcessFeedback](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_businessprocessfeedback.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionName`|Feedback Collection Method Name|string| |255| | |
|`ActionParam`|Feedback Collection Method Parameter|string| |255| | |
|`ActionType`|Feedback Collection Method|picklist| |255| | |
|`BusinessProcessDefinitionId`|Business Process Definition ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Business Process Feedback ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

