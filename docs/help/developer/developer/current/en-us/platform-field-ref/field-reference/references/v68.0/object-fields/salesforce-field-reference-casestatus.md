---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e529b83a2646d4c4e38504ce4988b98e1de7a24f6080f1b1927dcb069f23533c
title: CaseStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-casestatus.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-casestatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d78a846ccd8d25d88f2bea56e4870252f95b31ce2efbd15b1b19cb8f14eadb7b
products:
  - Salesforce Platform
---

# CaseStatus

Represents the status of a Case, such as New, On Hold, or In Process.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CaseStatus](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_casestatus.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|API Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Case Status Value ID|id| |18| | |
|`IsClosed`|Is Closed|boolean| | | | |
|`IsDefault`|Is Default|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Master Label|string| |255| | |
|`SortOrder`|Sort Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

