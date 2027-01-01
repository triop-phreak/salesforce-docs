---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c617034dac3392f92b0b642baddff5e27a754188d2ea08b478a4c9cc0f75a92b
title: Create Price Book Entries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_asset_migration_pricebookentries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_pricebookentries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f8907475d16a51934760e489955ca7875ac6c7df8ae238c6bb33df11a102662
description: Use the sObject API to create Price Book Entry records.
products:
  - Revenue Cloud
release: "264"
---
# Create Price Book Entries

Use the sObject API to create Price Book Entry records.

For the sObject API resource and a JSON example, refer to the Usage section of [PriceBookEntry](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_pricebookentry.htm).

Make sure that you migrate these Price Book Entry fields. The PricebookEntryId is used when creating orders.

 
| Price Book Entry Field | Requirement |
| --- | --- |
| IsActive | Specify True. |
| Pricebook2Id | The Pricebook2Id should not be null or blank. |
| Product2Id | The Product2Id should not be null or blank. |
| ProductSellingModelId | The ProductSellingModelId should not be null or blank. |
| UnitPrice | Enter the correct unit price for the product. |

See [PriceBookEntry](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_pricebookentry.htm).

After you create the necessary products and price book entries, [create historical initial-sale orders and generate assets from them](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_flow_from_orders.htm&release=264.0.0&type=5 "The recommended method for asset data migration to Revenue Cloud is to create, backdate, and activate historical initial-sale orders. With this method, the system generates asset data through standard Revenue Cloud flows, ensuring the highest level of data integrity.") or [create assets directly](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_flow_direct_assets_creation.htm&release=264.0.0&type=5 "Directly creating asset records, bypassing historical orders, is an alternative approach. Use this method only when recreating transactional history isn't possible or when specific business constraints prevent the use of orders.").