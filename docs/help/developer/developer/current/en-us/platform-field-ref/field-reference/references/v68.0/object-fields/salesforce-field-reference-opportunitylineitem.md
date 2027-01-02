---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7acc691e8ee9b09ad1a8efb3f26bc8069b2c185fded78fb85f6498f9834760ec
title: OpportunityLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-opportunitylineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-opportunitylineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7f5969c948e877a896ca62a90120d1637083a699b9672caa6d0b15561dd394c
products:
  - Salesforce Platform
---

# OpportunityLineItem

Represents an opportunity line item, which is a member of the list of Product2 products associated with an Opportunity.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OpportunityLineItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunitylineitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CanUseQuantitySchedule`|Quantity Scheduling Enabled|boolean| | | | |
|`CanUseRevenueSchedule`|Revenue Scheduling Enabled|boolean| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Line Description|string| |255| | |
|`HasQuantitySchedule`|Has Quantity Schedule|boolean| | | | |
|`HasRevenueSchedule`|Has Revenue Schedule|boolean| | | | |
|`HasSchedule`|Has Schedule|boolean| | | | |
|`Id`|Line Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastSyncTime`|Last Sync Time|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ListPrice`|List Price|currency| | |18|2|
|`Name`|Opportunity Product Name|string| |376| | |
|`OpportunityId`|Opportunity ID|reference| |18| | |
|`PricebookEntryId`|Price Book Entry ID|reference| |18| | |
|`Product2Id`|Product ID|reference| |18| | |
|`ProductCode`|Product Code|string| |255| | |
|`Quantity`|Quantity|double| | |12|2|
|`ServiceDate`|Date|date| | | | |
|`SortOrder`|Sort Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalPrice`|Total Price|currency| | |18|2|
|`UnitPrice`|Sales Price|currency| | |18|2|

