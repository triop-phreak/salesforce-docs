---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 221b501cc5718b67cd31790a351fe532df30cb7282b4eb2a5f650ea0f44db391
title: Audience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-audience.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-audience.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4229ba53a7b7b26c943d6ec2ac51a396cb0247c5cc62c87d4e9210f63bc284ad
products:
  - Salesforce Platform
---

# Audience

Represents an audience that is defined by criteria and can be assigned and used for targeting in an Experience Cloud site. This object is available in API version 44.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Audience](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_audience.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AudienceName`|Audience Name|string| |80| | |
|`ContainerId`|Container ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`FormulaFilterType`|Formula Filter Type|picklist| |255| | |
|`Id`|Audience ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

