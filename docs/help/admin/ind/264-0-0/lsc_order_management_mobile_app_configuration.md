---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ec1c53ee2e0136ab84d2eb617343398aeb4057627eaf282de0070549439d8aa
title: Mobile App Configuration for Quotes and Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_mobile_app_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_mobile_app_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4769051f0c528f63c822b311984664443d480e3cad25de5fa46c89d00daccc0b
description: Set up object metadata cache configurations for quotes and pricing objects your mobile app needs for online and offline access.
products:
  - Life Sciences
release: "264"
---
# Mobile App Configuration for Quotes and Pricing

Set up object metadata cache configurations for quotes and pricing objects your mobile app needs for online and offline access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Generate a metadata cache to package the object schema configuration that the Life Sciences Cloud mobile app uses for online and offline access. This cache defines how the mobile app fetches and stores this metadata when the device is offline.

  
| Object | Type | Where Clause |
| --- | --- | --- |
| Quote | Data | Not applicable |
| QuoteLineItem | Data | Not applicable |
| QuoteDocument | Data | Not applicable |
| Quote Document Recipient | Data | Not applicable |
| DigitalSignature | Data | Not applicable |
| DocumentRecipient | Data | Not applicable |
| Pricebook2 | Data | Not applicable |
| PricebookEntry | Data | Not applicable |
| PriceAdjustmentSchedule | Data | Not applicable |
| PriceAdjustmentTier | Data | Not applicable |
| Product2 | Data | Not applicable |
| ProductSellingModel | Data | Not applicable |
| ProductCategoryProduct | Data | Not applicable |
| LifeSciMarketableProduct | Data | Not applicable |
| ProductTerritoryAvailability | Data | `Territory.Name = '{USER.TERRITORY}' AND AlignmentType = 'Territory Exclusion'` |
| ProductTerrDtlAvailability | Data | `Territory.Name = '{USER.TERRITORY}' AND AlignmentType = 'Territory Exclusion'` |
| LifeSciProductAcctRstrc | Data | Not applicable |
| UnitOfmeasure | Data | Not applicable |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important If you create a custom object in the Price Adjustment Matrix element for dynamic discounting, create a corresponding metadata configuration record for it to be available on iPad.

Pricing on an iPad runs from cached, offline data. If you update a price book or pricing procedure, those changes don't reach a field rep's iPad automatically. If field reps report pricing that doesn't match your latest configuration, regenerate the metadata cache.

#### See Also

- [Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&language=en_US&type=5)
- [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&language=en_US&type=5)