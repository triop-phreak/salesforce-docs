---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fb0b777082b99c63cd99f02682708eff7e8012fe00de86b9528e1118384743c
title: CreditMemoLineTax
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-creditmemolinetax.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-creditmemolinetax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7436a2aca686301399c62e58d6ae8ef3fcea26d60b8b22aa98f6e76e1987b685
products:
  - Salesforce Platform
---

# CreditMemoLineTax

Represents tax information of a credit memo line of type Tax. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CreditMemoLineTax in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingAddressId`|Credit Memo Address Group ID|reference| |18| | |
|`CalculationStatus`|Calculation Status|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditMemoLineId`|Credit Memo Line ID|reference| |18| | |
|`CreditMemoLineTaxNumber`|Name|string| |255| | |
|`Description`|Description|string| |255| | |
|`EndDate`|End Date|date| | | | |
|`Id`|Credit Memo Line Tax ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LegalEntityAccountingPeriodId`|Legal Entity Accounting Period ID|reference| |18| | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`ReferenceEntityItemId`|Invoice Line Tax ID|reference| |18| | |
|`ShipFromAddressId`|Credit Memo Address Group ID|reference| |18| | |
|`ShippingAddressId`|Credit Memo Address Group ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxAmount`|Tax Amount|currency| | |18|2|
|`TaxCode`|Tax Code|string| |255| | |
|`TaxDocumentNumber`|Tax Document Number|string| |255| | |
|`TaxEffectiveDate`|Tax Effective Date|date| | | | |
|`TaxName`|Tax Name|string| |255| | |
|`TaxRate`|Tax Rate|percent| | |5|2|
|`TaxTransactionNumber`|Tax Transaction Number|string| |255| | |
|`TaxTreatmentId`|Tax Treatment ID|reference| |18| | |

## CreditMemoLineTaxFeed

Feed tracking for CreditMemoLineTax.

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
|`LinkUrl`|Link Url|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## CreditMemoLineTaxHistory

History for tracked fields of CreditMemoLineTax.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditMemoLineTaxId`|Credit Memo Line Tax ID|reference| |18| | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Credit Memo Line Tax History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

