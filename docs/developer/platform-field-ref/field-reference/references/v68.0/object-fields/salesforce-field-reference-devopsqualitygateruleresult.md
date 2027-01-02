---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebad9d2d6f32ef5e77ea511e85c303f4bee86f6bacc142895f1658a9ce38166f
title: DevopsQualityGateRuleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-devopsqualitygateruleresult.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-devopsqualitygateruleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ef3ad3dc577d3b09c2aeb56897b5cc0b41b737286a677fa1fce18b61a0c8026
products:
  - Salesforce Platform
---

# DevopsQualityGateRuleResult

Stores the outcome of an individual quality gate rule evaluation performed during a quality gate assessment. It records the execution status of a specific quality gate rule and associates the result with the overall quality gate evaluation, enabling detailed tracking, monitoring, and reporting of quality gate compliance within the DevOps process. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DevopsQualityGateRuleResult](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_devopsqualitygateruleresult.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DevopsQualityGateResultId`|DevopsQualityGateResult ID|reference| |18| | |
|`DevopsQualityGateRuleId`|DevopsQualityGateRule ID|reference| |18| | |
|`Id`|Quality Gate Rule Result ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

