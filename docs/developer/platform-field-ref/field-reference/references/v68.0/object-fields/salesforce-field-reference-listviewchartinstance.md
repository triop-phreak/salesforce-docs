---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d8c3ab6679752d38e9892d498a34106f44ba6ed4512d88a5c8f13b0711c4449
title: ListViewChartInstance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-listviewchartinstance.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-listviewchartinstance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92d8aebfd3d27a71a8891609bfdd9cc9f5437aa4e34d9167f6a34123fe360b54
products:
  - Salesforce Platform
---

# ListViewChartInstance

Retrieves metadata for all standard and custom charts for a given entity in context of a given list view. This object is available in API versions 34.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ListViewChartInstance](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_listviewchartinstance.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AggregateField`|Aggregate Field|string| |255| | |
|`AggregateType`|Aggregate Type|picklist| |255| | |
|`ChartType`|TODO, use alias|picklist| |255| | |
|`DataQuery`|SOQL Query for Chart Data|textarea| |1333| | |
|`DataQueryWithoutUserFilters`|SOQL Query for Desktop Chart Data without S1 User Filters|textarea| |1333| | |
|`DeveloperName`|API Name|string| |80| | |
|`ExternalId`|ListView Chart Instance ID|string| |255| | |
|`GroupingField`|Grouping Field|string| |255| | |
|`Id`|List View Chart Instance ID|id| |18| | |
|`IsDeletable`|Deletable|boolean| | | | |
|`IsEditable`|Editable|boolean| | | | |
|`IsLastViewed`|Last Viewed|boolean| | | | |
|`Label`|Label|string| |255| | |
|`ListViewChartId`|List View Chart ID|reference| |18| | |
|`ListViewContextId`|List View ID|reference| |18| | |
|`SourceEntity`|Entity|string| |255| | |

