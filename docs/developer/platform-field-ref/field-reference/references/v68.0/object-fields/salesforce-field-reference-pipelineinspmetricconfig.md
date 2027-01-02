---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0b1c7659bae6a494ec7fc55b5f9f4fb4ae6aeac72236dd696ee85e692bb76dd
title: PipelineInspMetricConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pipelineinspmetricconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pipelineinspmetricconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75f5dea3f7f309da373ccd0337698334ab68d111f5d97817d7ae40e7d828edf3
products:
  - Salesforce Platform
---

# PipelineInspMetricConfig

Represents the configuration of a forecast category metric that appears in the Pipeline Inspection view. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PipelineInspMetricConfig](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pipelineinspmetricconfig.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Pipeline Inspection Metric Configuration ID|id| |18| | |
|`IsCumulative`|Cumulative|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |50| | |
|`Metric`|Metric|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

