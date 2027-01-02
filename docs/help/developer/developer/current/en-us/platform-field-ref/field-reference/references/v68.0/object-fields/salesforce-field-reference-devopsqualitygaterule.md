---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06babd16042716a9481c4ab29e2b9d262c19db742dbd7a8d012d2050e2e3ee53
title: DevopsQualityGateRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-devopsqualitygaterule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-devopsqualitygaterule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18ea9f117c91eb4ab322e4233b42d36290984fa55ff64efad612d3d748cad480
products:
  - Salesforce Platform
---

# DevopsQualityGateRule

Defines the criteria that must be evaluated as part of a quality gate assessment within the DevOps process. Each rule specifies a validation condition, such as severity, pass percentage, or essential test requirements, along with an optional threshold value. These rules are used to determine whether a quality gate passes or fails before allowing progression through the deployment pipeline. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DevopsQualityGateRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_devopsqualitygaterule.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DevopsQualityGateId`|DevopsQualityGate ID|reference| |18| | |
|`Id`|Quality Gate Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Rule`|Rule|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Threshold`|Threshold|int|9| | | |

