---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8331d8098430ea753b2cf46cf2a80fe687333af59d941d5c3fae98d3c2b0b3cb
title: ForecastingSourceDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastingsourcedefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastingsourcedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 341ee39ba579bba52c1589c8ad4c4b1e2d5d8bb5f1daaecdd6f99af8619b42e6
products:
  - Salesforce Platform
---

# ForecastingSourceDefinition

Represents the object, measure, date type, and hierarchy that a forecast uses to project sales. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingSourceDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastingsourcedefinition.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CategoryField`|Custom Field Definition ID|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DateField`|Custom Field Definition ID|picklist| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`FamilyField`|Custom Field Definition ID|picklist| |255| | |
|`Id`|Forecasting Source Definition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`MeasureField`|Custom Field Definition ID|picklist| |255| | |
|`SourceObject`|Custom Object Definition ID|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Territory2Field`|Custom Field Definition ID|picklist| |255| | |
|`UserField`|Custom Field Definition ID|picklist| |255| | |

