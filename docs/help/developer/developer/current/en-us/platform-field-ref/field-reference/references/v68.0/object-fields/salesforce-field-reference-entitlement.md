---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 619678494335b3ec4912962383e5e3a3671f77fa735a056e5963caf5ee9e6429
title: Entitlement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-entitlement.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-entitlement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f69b20b04a0ba69adf6774c47485ef628f5b036305b29219fa0e06efa934b68d
products:
  - Salesforce Platform
---

# Entitlement

Represents the customer support an account or contact is eligible to receive. This object is available in API version 18.0 and later. Entitlements may be based on an asset, product, or service contract.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Entitlement](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_entitlement.htm) in the *Field Service Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AssetId`|Asset ID|reference| |18| | |
|`AssetWarrantyId`|Asset Warranty ID|reference| |18| | |
|`BusinessHoursId`|Business Hours ID|reference| |18| | |
|`CasesPerEntitlement`|Cases Per Entitlement|int|9| | | |
|`ContractLineItemId`|Contract Line Item ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EndDate`|End Date|date| | | | |
|`Id`|Entitlement ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPerIncident`|Per Incident|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationId`|Location ID|reference| |18| | |
|`Name`|Entitlement Name|string| |255| | |
|`RemainingCases`|Remaining Cases|int|9| | | |
|`RemainingWorkOrders`|Remaining Work Orders|int|9| | | |
|`ServiceContractId`|Service Contract ID|reference| |18| | |
|`SlaProcessId`|Entitlement Process ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`Status`|Status|picklist| |255| | |
|`SvcApptBookingWindowsId`|Operating Hour ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |40| | |
|`WorkOrdersPerEntitlement`|Work Orders Per Entitlement|int|9| | | |

## EntitlementFeed

Feed tracking for Entitlement.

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

## EntitlementHistory

History for tracked fields of Entitlement.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`EntitlementId`|Entitlement ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Entitlement History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

