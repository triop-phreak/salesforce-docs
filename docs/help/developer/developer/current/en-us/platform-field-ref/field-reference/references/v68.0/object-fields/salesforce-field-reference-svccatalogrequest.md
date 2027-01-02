---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5942a3c35e4281f67f398dfd3e97dbe1e38b611ef8cf3cb7a33e8e7b3014e78
title: SvcCatalogRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-svccatalogrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-svccatalogrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc23a3aa941ce46b6303af2fe0c649bc7e9b97a1e44cfd041370c43e5b3b9d7a
products:
  - Salesforce Platform
---

# SvcCatalogRequest

Represents a request made by a user using the Service Catalog. Catalog builders use this object to report on Service Catalog activity. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SvcCatalogRequest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_svccatalogrequest.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdditionalAttributesInfo`|Additional Attribute Information|textarea| |32000| | |
|`CaseId`|Case ID|reference| |18| | |
|`CatalogItemDescription`|Catalog Item Description|textarea| |4000| | |
|`CatalogItemName`|Catalog Item Name|string| |80| | |
|`CatalogItemVersion`|Catalog Item Version|string| |128| | |
|`ClosedDate`|Closed Date|datetime| | | | |
|`Context`|Context|textarea| |32000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreatedFromRecordId`|Created From Record ID|reference| |18| | |
|`Id`|Service Catalog Request ID|id| |18| | |
|`IsClosed`|Closed|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`ItemFlowVersion`|Item Flow Version ID|string| |128| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Service Catalog Request Number|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProductAttributes`|Product Attributes|textarea| |32000| | |
|`ProductId`|Product ID|reference| |18| | |
|`ReferenceObjectId`|Reference Object ID|reference| |18| | |
|`ServiceCatalogRequestId`|Service Catalog Request ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SubmitterId`|User ID|reference| |18| | |
|`SvcCatalogItemDefinitionId`|Service Catalog Item Definition ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetCustomerId`|Target Customer ID|reference| |18| | |

## SvcCatalogRequestHistory

History for tracked fields of SvcCatalogRequest.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Service Catalog Request History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`SvcCatalogRequestId`|Service Catalog Request ID|reference| |18| | |

## SvcCatalogRequestShare

Sharing for SvcCatalogRequest.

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

