---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1011416a624bbbc213d02d19c529eff1952644d0ce4113edc5bc3fbabc9ea07
title: DataKitDeployEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-datakitdeployevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-datakitdeployevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce75733e03d9103a2a321ccbf7aaaeb8af76e06d1cb6eb357279fad413fd2869
products:
  - Salesforce Platform
---

# DataKitDeployEvent

Represents a data kit deployment event that notifies subscribers of the status of the data kit component deployment. This object is available in API version 61.0 or later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DataKitDeployEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_datakitdeployevent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataKitDeployStatus`|Data Kit Deployment Status|picklist| |255| | |
|`DataKitName`|Data Kit Name|string| |200| | |
|`DataspaceName`|Dataspace Name|string| |80| | |
|`DeployStartTime`|Data Kit Deployment Start Time|datetime| | | | |
|`ErrorDetails`|Error Message|textarea| |128000| | |
|`EventCreationDate`|Event Creation Date|datetime| | | | |
|`EventPublishDate`|Event Publish Date|datetime| | | | |
|`EventType`|Event Type|picklist| |255| | |
|`EventUuid`|Event UUID|string| |36| | |
|`IsDataKitDeployStatusSuccess`|[Deprecated] Data Kit Deployment Status|string| |200| | |
|`JobIdentifier`|Data Kit Deploy Job Identifier|string| |200| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`TemplateName`|Data Kit Component Template Name|string| |400| | |

