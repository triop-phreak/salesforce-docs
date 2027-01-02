---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 095f35568a827ec7ca60b1b1d4bc224c29519ccdff5e791b162d20053f4f222c
title: RuleTerritory2Association
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-ruleterritory2association.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-ruleterritory2association.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1044896e592e1c6f80847f8e1a4c90a564fc4bb5b248afe740d8cdf465409d3
products:
  - Salesforce Platform
---

# RuleTerritory2Association

Represents a record-assignment rule and its association to an object, such as Account. Available if Sales Territories has been enabled.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [RuleTerritory2Association](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_ruleterritory2association.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Rule Territory Association ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsInherited`|Apply to Child Territories|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RuleId`|Object Territory Assignment Rule ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Territory2Id`|Territory ID|reference| |18| | |

