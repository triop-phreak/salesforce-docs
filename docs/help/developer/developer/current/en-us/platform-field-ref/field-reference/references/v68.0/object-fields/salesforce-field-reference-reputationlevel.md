---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8d037f1964666b3bae4c8bbb2087e59bdf67aec934c132ee5ae67d100a23be7
title: ReputationLevel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-reputationlevel.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-reputationlevel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77a257a053fd84fa666c049889b492cc22f36c839930ba222fbe5076318195ab
products:
  - Salesforce Platform
---

# ReputationLevel

Represents a reputation level defined for an Experience Cloud site. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ReputationLevel](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_reputationlevel.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Reputation Level ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Label`|Level Name|string| |50| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LevelNumber`|Level Number|int|9| | | |
|`ParentId`|Parent ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Threshold`|Point Threshold|double| | |15|0|

