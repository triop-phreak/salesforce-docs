---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7444c8c1e5abfb0701c721a14fe93e2fdd867dc7eafd4e87ad0b427fe155a932
title: AssetActionSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-assetactionsource.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-assetactionsource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 217ffbddb432491047ea8ca779ab79d74ef02c3898c915c90f4c135a629edf3e
products:
  - Salesforce Platform
---

# AssetActionSource

Represents an optional way to record what transactions caused changes to lifecycle-managed assets. Use it to trace financial and other information about asset actions. This object supports Salesforce order products and work order line items, and transaction IDs from other systems. The fields can’t be edited. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AssetActionSource](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetactionsource.htm) in the *Object Reference for the Salesforce Platform* and *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualTax`|Actual Tax|currency| | |18|2|
|`AdjustmentAmount`|Adjustment Amount|currency| | |18|2|
|`AssetActionId`|Asset Action ID|reference| |18| | |
|`AssetActionSourceNumber`|Name|string| |255| | |
|`BillingReference`|Billing Reference|string| |80| | |
|`BillingTerm`|Billing Term|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Discount`|Discount|percent| | |5|2|
|`DiscountAmount`|Discount Amount|currency| | |18|2|
|`EffectiveGrantDate`|Effective Grant Date|datetime| | | | |
|`EndDate`|End Date|datetime| | | | |
|`EstimatedTax`|Estimated Tax|currency| | |18|2|
|`ExternalReference`|External Reference|string| |255| | |
|`ExternalReferenceDataSource`|External Reference Data Source|string| |255| | |
|`Id`|Asset Action Source ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`ListPrice`|List Price|currency| | |18|2|
|`NetUnitPrice`|Net Unit Price|currency| | |18|2|
|`ObligatedAmount`|Obligated Amount|currency| | |18|2|
|`OriginalLineNumber`|Original Line Number|int|9| | | |
|`PeriodBoundary`|Period Boundary|picklist| |255| | |
|`PeriodBoundaryDay`|Period Boundary Day|int|9| | | |
|`PeriodBoundaryStartMonth`|Period Boundary Start Month|picklist| |255| | |
|`PricebookEntryId`|Price Book Entry ID|reference| |18| | |
|`PricingTermCount`|Pricing Term Count|double| | |14|2|
|`ProductAmount`|Product Amount|currency| | |18|2|
|`ProductSellingModelId`|Product Selling Model ID|reference| |18| | |
|`ProrationPolicyId`|Proration Policy ID|reference| |18| | |
|`Quantity`|Quantity|double| | |14|2|
|`ReferenceEntityItemId`|Reference Entity Item ID|reference| |18| | |
|`SegmentIdentifier`|Segment Identifier|string| |255| | |
|`StartDate`|Start Date|datetime| | | | |
|`Subtotal`|Subtotal|currency| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxTreatmentId`|Tax Treatment ID|reference| |18| | |
|`TotalLineAmount`|Total Line Amount|currency| | |18|2|
|`TotalPrice`|Total Price|currency| | |18|2|
|`TransactionDate`|Transaction Date|datetime| | | | |
|`UnitPrice`|Unit Price|currency| | |18|2|

