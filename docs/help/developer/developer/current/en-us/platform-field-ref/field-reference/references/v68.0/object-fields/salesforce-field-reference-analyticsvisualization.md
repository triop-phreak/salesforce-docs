---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 718f59a4353bd7c16a840faf22905724603931c202ad315a3b6232da08099402
title: AnalyticsVisualization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-analyticsvisualization.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-analyticsvisualization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb3a3ba34d6ab88fcc7b2c07f22e6f413ddab94df2964d1813eeb76ea62ff3cf
products:
  - Salesforce Platform
---

# AnalyticsVisualization

Represents a Tableau Next viusalization. This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AnalyticsVisualization](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_analyticsvisualization.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AnalyticsWorkspaceId`|Analytics Workspace ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |4000| | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|AnalyticsVisualization ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastDraftModifiedDate`|Last Draft Modified Date|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastPublishedDate`|Last Published Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`OwnerId`|User ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TemplateAssetSourceName`|TemplateAssetSourceName|string| |255| | |
|`TemplateSource`|TemplateSource|string| |255| | |
|`Version`|Visualization Entity Version|double| | |18|0|

