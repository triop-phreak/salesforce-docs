---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5c9952c4c70cfa7ecfebae49ad4738a074030c35d4a85b5e17a00dec88f6e13
title: PipelineInspectionListView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pipelineinspectionlistview.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pipelineinspectionlistview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b73f6a9028cb6435387c3f55255cd252ed4baf759658ae87bffe555d93797673
products:
  - Salesforce Platform
---

# PipelineInspectionListView

Represents a pipeline view, an intelligence view, or a saved filter. A pipeline view shows a set of opportunity records, based on specific criteria. An intelligence view shows a set of account, lead, or contact records, based on specific criteria. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PipelineInspectionListView](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pipelineinspectionlistview.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChangePeriodLiteralType`|Change Period Literal Type|picklist| |255| | |
|`ChangePeriodStartDate`|Change Period Start Date|date| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DateLiteralType`|Date Literal Type|picklist| |255| | |
|`EndDate`|End Date|date| | | | |
|`Id`|Pipeline Inspection List View ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSystemManaged`|System Managed|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ListViewId`|List View ID|reference| |18| | |
|`MarketSegments`|Market Segments|textarea| |131072| | |
|`StartDate`|Start Date|date| | | | |
|`SummaryField`|Custom Field Definition ID|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |
|`ViewType`|View Type|picklist| |255| | |

