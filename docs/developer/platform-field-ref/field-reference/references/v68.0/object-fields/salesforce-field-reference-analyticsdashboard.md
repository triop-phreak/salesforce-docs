---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36562e7279433c4d831cdeb5350cbcc4c38d3addbb7c5727a9e9a7ff83652ec1
title: AnalyticsDashboard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-analyticsdashboard.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-analyticsdashboard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 410a00f6d3c3ea1434d0883d49474504b3f39af678598d2c3941f4895333b9ac
products:
  - Salesforce Platform
---

# AnalyticsDashboard

Represents a Tableau Next dashboard. This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AnalyticsDashboard](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_analyticsdashboard.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AnalyticsWorkspaceId`|Analytics Workspace ID|reference| |18| | |
|`BackgroundSourceId`|Asset File ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomConfig`|Custom Config|textarea| |32000| | |
|`Description`|Description|textarea| |4000| | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Analytics Dashboard ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastDraftModifiedDate`|Last Draft Modified Date|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastPublishedDate`|Last Published Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`OwnerId`|User ID|reference| |18| | |
|`Style`|Style|textarea| |32000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TemplateAssetSourceName`|TemplateAssetSourceName|string| |255| | |
|`TemplateSource`|TemplateSource|string| |255| | |
|`Version`|Version|double| | |18|0|

