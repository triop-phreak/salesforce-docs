---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75169e396df37095d191e36285696ee0282d4acc3b670d56613655e1d23e6529
title: AdditionalNumber
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-additionalnumber.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-additionalnumber.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d29dcbfdb52b1d5a5c8dabdaf88559498bd9e9fc50736c904f99276152a7f310
products:
  - Salesforce Platform
---

# AdditionalNumber

Represents an optional additional number for a call center. This additional number is visible in the call center's phone directory.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AdditionalNumber](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_additionalnumber.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CallCenterId`|Call Center ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`Id`|Additional Directory Number ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |80| | |
|`Phone`|Phone|phone| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

