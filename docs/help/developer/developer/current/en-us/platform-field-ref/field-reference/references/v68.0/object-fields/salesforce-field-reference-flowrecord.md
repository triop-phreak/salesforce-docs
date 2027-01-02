---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49f8223b2d111494a274d4bb4ca2a4325dc564c232e07e626d819726dfd71e21
title: FlowRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-flowrecord.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-flowrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f9c53e7900a10e7d24f85c90d9767a7842aadee57e05bd01fe7846a0627cd92
products:
  - Salesforce Platform
---

# FlowRecord

Represents the details of a flow. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowRecord](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_flowrecord.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivationId`|Segment Activation ID|reference| |18| | |
|`ActiveVersionId`|Flow Version ID|reference| |18| | |
|`ApiName`|API Name|string| |255| | |
|`ApiVersion`|API Version|int|9| | | |
|`AreMetricsLoggedToDataCloud`|Log Metrics to Data Cloud|boolean| | | | |
|`AssociatedRecordId`|Associated Record ID|reference| |18| | |
|`Builder`|Built with|string| |255| | |
|`CapacityCategory`|Capacity Category|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DataSpaceId`|Data Space ID|reference| |18| | |
|`Description`|Description|textarea| |65535| | |
|`ElementEntries`|Element Runs|int|9| | | |
|`ElementErrors`|Element Errors|int|9| | | |
|`ErrorCode`|Error Code|picklist| |255| | |
|`ErrorDetails`|Error Details|string| |255| | |
|`FlowCategory`|Category|string| |255| | |
|`FlowDefinition`|Flow Definition|string| |15| | |
|`FlowLabel`|Flow Label|string| |255| | |
|`FlowSubcategory`|Subcategory|string| |255| | |
|`FlowTags`|Tags|string| |255| | |
|`FlowType`|Flow Type|picklist| |255| | |
|`Health`|Element Error Rate|int|9| | | |
|`Id`|Flow ID|id| |18| | |
|`InstalledPackageName`|Package Name|string| |255| | |
|`IsCitizenEnabled`|Enabled for Non-Admins|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOverridable`|Overridable|boolean| | | | |
|`IsPaused`|Paused|boolean| | | | |
|`IsTemplate`|Template|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ListId`|List ID|reference| |18| | |
|`LogsEnabledFlowVersion`|Flow Version with Logs Enabled|int|9| | | |
|`ManageableState`|Package State|picklist| |255| | |
|`Name`|Flow Label|string| |255| | |
|`NamespacePrefix`|Flow Namespace|string| |40| | |
|`OverriddenById`|Flow ID|reference| |18| | |
|`OverriddenFlowId`|Flow ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProgressStatus`|Status|picklist| |255| | |
|`ScheduledStartDate`|Scheduled Start Date|datetime| | | | |
|`SegmentId`|Segment ID|reference| |18| | |
|`SourceTemplateId`|Flow ID|reference| |18| | |
|`StartSource`|Start Trigger|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TriggerObjectOrEventLabel`|Triggering Object or Platform Event Label|string| |255| | |
|`Type`|Type|picklist| |255| | |

## FlowRecordHistory

History for tracked fields of FlowRecord.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`FlowRecordId`|Flow ID|reference| |18| | |
|`Id`|Flow Record History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## FlowRecordShare

Sharing for FlowRecord.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

