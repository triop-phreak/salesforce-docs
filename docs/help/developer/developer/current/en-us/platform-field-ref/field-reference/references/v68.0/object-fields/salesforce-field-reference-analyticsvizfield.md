---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f13ace609d90465b4795feced016ce848ace13cec9194843d77e5d37d9e4d225
title: AnalyticsVizField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-analyticsvizfield.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-analyticsvizfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7ab13635df1e39ace2cbea1093e71a9ae411f44cb2d555c4471800aae164d7b
products:
  - Salesforce Platform
---

# AnalyticsVizField

Represents a Tableau Next viusalization field. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AnalyticsVizField](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_analyticsvizfield.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdHocCalc`|Ad-hoc Calculation|textarea| |32000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DisplayCategory`|Display Category|picklist| |255| | |
|`FieldKey`|Field Key|string| |255| | |
|`Function`|Function|picklist| |255| | |
|`HierarchyLevel`|Hierarchy Level|int|9| | | |
|`HierarchyName`|Hierarchy Name|string| |255| | |
|`Id`|AnalyticsVizField ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Label`|Label|string| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LatitudeOrY`|The latitude or Y coordinate of the field|string| |255| | |
|`LongitudeOrX`|The longitude or X coordinate of the field|string| |255| | |
|`PositionName`|The position name of the field|string| |255| | |
|`Positional`|The map positional of the field|textarea| |32000| | |
|`Role`|Role|picklist| |255| | |
|`SemanticFieldApiName`|Semantic Field API Name|string| |255| | |
|`SemanticObjectApiName`|Semantic Object API Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |
|`UniqueIndex`|Unique constraint formula for an analytics visualization field|string| |255| | |
|`VisualizationId`|AnalyticsVisualization ID|reference| |18| | |

