---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eebc402175d63cde96f8d989f139d38d3e303c71436075aed8a709675d38d324
title: SfdcPartnerSbscrOfferItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-sfdcpartnersbscrofferitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-sfdcpartnersbscrofferitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac55a33dac4959e797f39a6acc3da5147aed727d13f3fa79d5718a285980fd0f
products:
  - Salesforce Platform
---

# SfdcPartnerSbscrOfferItem

Represents a line item within a partner subscriber offer. Includes all necessary information about the line-item being sold, including quantity and cost. This object is available in API version 66.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SfdcPartnerSbscrOfferItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_sfdcpartnersbscrofferitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingTreatment`|Billing Treatment|picklist| |255| | |
|`CommodityCode`|Commodity Code|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CustomerUnitPricePerMonth`|Unit Price Per Month|currency| | |18|2|
|`ExternalProductDescription`|Description|string| |255| | |
|`Id`|Partner Subscriber Offer Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LineItemPeriodTotal`|Line Item Period Total|currency| | |18|2|
|`LineItemTotal`|Line Item Total|currency| | |18|2|
|`Name`|Offer Item Number|string| |255| | |
|`PartnerProvisionProductName`|Product Name|string| |255| | |
|`PartnerSubscriberOfferId`|Partner Subscriber Offer ID|reference| |18| | |
|`ProductType`|Product Type|picklist| |255| | |
|`Quantity`|Product Quantity|int|9| | | |
|`ServiceEndDate`|Service End Date|date| | | | |
|`ServiceStartDate`|Service Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Unit`|Unit|picklist| |255| | |

