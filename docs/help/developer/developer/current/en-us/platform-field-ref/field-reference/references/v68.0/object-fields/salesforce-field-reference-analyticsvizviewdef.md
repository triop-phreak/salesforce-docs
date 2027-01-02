---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c76f7d99f755e5043a3804cd8cf4a346856ee2c405b2b6ccd4f999ecaaf9415
title: AnalyticsVizViewDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-analyticsvizviewdef.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-analyticsvizviewdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d7ec175611b414ee66624dcb6b710a532b7792d3342e0e9177d72d979e9af6f
products:
  - Salesforce Platform
---

# AnalyticsVizViewDef

Represents a Tableau Next viusalization view definition. This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AnalyticsVizViewDef](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_analyticsvizviewdef.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|AnalyticsVizViewDef ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOriginal`|Original View|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`OwnerId`|User ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Version`|Analytics Visualization View Definition API Version|double| | |18|0|
|`VisualizationId`|AnalyticsVisualization ID|reference| |18| | |

