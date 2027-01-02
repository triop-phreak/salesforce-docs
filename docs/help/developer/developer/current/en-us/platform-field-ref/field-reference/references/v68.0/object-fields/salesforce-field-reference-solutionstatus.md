---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cf6401ee9cf8356453a381ded571bde0520c7b20191b93dbc9e94e0fcd32de7
title: SolutionStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-solutionstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-solutionstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: beaf06e76bed96e7e628d1dadfadb88bdc12307bc422d4591ed550bc5424334f
products:
  - Salesforce Platform
---

# SolutionStatus

Represents the status of a Solution, such as Draft, Reviewed, and so on.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SolutionStatus](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_solutionstatus.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|API Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Solution Status Value ID|id| |18| | |
|`IsDefault`|Is Default|boolean| | | | |
|`IsReviewed`|Is Reviewed|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Master Label|string| |255| | |
|`SortOrder`|Sort Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

