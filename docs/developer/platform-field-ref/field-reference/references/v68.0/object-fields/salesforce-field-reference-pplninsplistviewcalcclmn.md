---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccff80d27e2f0450515c60bc7c54a997aa45ef10f75cd7d4bceaca78e0ef991a
title: PplnInspListViewCalcClmn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pplninsplistviewcalcclmn.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pplninsplistviewcalcclmn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4479f40a24101bbefab012c4cb978db2ac3d1facc326a1ec23011d466a643a43
products:
  - Salesforce Platform
---

# PplnInspListViewCalcClmn

Represents a column configuration for a pipeline inspection list view. Determines which calculated columns appear in a pipeline or intelligence view and their display order. This object is available in API version 66.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PplnInspListViewCalcClmn](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pplninsplistviewcalcclmn.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ColumnName`|Column Name|picklist| |255| | |
|`ColumnWidth`|Column Width|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Pipeline Inspection List View Calculated Column ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PipelineInspectionListViewId`|Pipeline Inspection List View ID|reference| |18| | |
|`SortOrder`|Sort Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

