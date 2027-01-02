---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0e0f77430e32072f98c22d6065a0ef20d4e9a4bb269a1e9c30bba7efe991e2f
title: DataLakeObjectInstance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-datalakeobjectinstance.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-datalakeobjectinstance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29483b1d076422418d0fe647c5ac826da648d8c186e6da7e563473ea11046ed4
products:
  - Salesforce Platform
---

# DataLakeObjectInstance

Represents a data lake object (DLO). This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DataLakeObjectInstance](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_datalakeobjectinstance.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccelerationEnabled`|Accelerated|picklist| |255| | |
|`AccelerationSchedule`|Acceleration Schedule|picklist| |255| | |
|`Billable`|Billable|picklist| |255| | |
|`Category`|Category|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DataLakeObjectNamespacePrefix`|Data Lake Object Namespace Prefix|string| |255| | |
|`DataLakeObjectRef`|Data Lake Object Definition ID|picklist| |255| | |
|`DataLakeObjectStatus`|Data Lake Object Status|picklist| |255| | |
|`DeletionRecordsDataLakeObject`|Deletion Records Data Lake Object Name|string| |40| | |
|`Description`|Description|string| |255| | |
|`ExternalName`|External Name|string| |255| | |
|`ExternalObjectErrorCode`|External Object Error Code|string| |255| | |
|`ExternalObjectErrorStatus`|External Object Error Status|picklist| |255| | |
|`HydrationStatus`|Hydration Status|picklist| |255| | |
|`Id`|Data Lake Object Instance ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastDataChangeStatusDateTime`|Last Data Change Status Date Time|datetime| | | | |
|`LastDataChangeStatusErrorCode`|Last Data Change Status Error Code|string| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastRefreshDate`|Last Updated On|datetime| | | | |
|`LastSyncedFingerprint`|Last Synced Fingerprint|textarea| |32000| | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MktDataLakeObjectDeveloperName`|Mkt Data Lake Object Developer Name|string| |40| | |
|`MktDataLakeObjectLabel`|Mkt Data Lake Object Label|string| |40| | |
|`Name`|Name|string| |255| | |
|`ProblemRecordsDataLakeObject`|Problem Records Data Lake Object Name|string| |40| | |
|`Storage`|Storage|picklist| |255| | |
|`SyncStatus`|Sync Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalNumberOfFields`|Total # Of Fields|int|9| | | |
|`TotalRecords`|Total Records|long|18| | | |

## DataLakeObjectInstanceFeed

Feed tracking for DataLakeObjectInstance.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## DataLakeObjectInstanceHistory

History for tracked fields of DataLakeObjectInstance.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataLakeObjectInstanceId`|Data Lake Object Instance ID|reference| |18| | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Data Lake Object History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## DataLakeObjectInstanceShare

Sharing for DataLakeObjectInstance.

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

