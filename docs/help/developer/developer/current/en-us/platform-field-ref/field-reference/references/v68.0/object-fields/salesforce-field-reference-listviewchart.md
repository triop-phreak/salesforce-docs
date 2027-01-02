---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b57769377f799e91e182a7130c37a1838619bbae75a33c5347377f016f560ef
title: ListViewChart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-listviewchart.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-listviewchart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b73c8966c44ce5bb048d4f25b685231f17f409d69f544af03f1b6a15aec0134
products:
  - Salesforce Platform
---

# ListViewChart

Represents a graphical chart that’s displayed on Salesforce for Android, iOS, and mobile web list views. The chart aggregates data that is filtered based on the list view that’s currently displayed. This object is available in API version 33.0 and later and is accessible by portal users.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ListViewChart](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_listviewchart.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AggregateField`|Custom Field Definition ID|picklist| |255| | |
|`AggregateType`|Aggregate Type|picklist| |255| | |
|`ChartType`|Chart Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|API Name|string| |80| | |
|`GroupingField`|Custom Field Definition ID|picklist| |255| | |
|`Id`|List View Chart ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`OwnerId`|User ID|reference| |18| | |
|`SobjectType`|Custom Object Definition ID|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

