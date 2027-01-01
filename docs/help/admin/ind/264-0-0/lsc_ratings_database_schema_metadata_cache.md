---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cbe42328131fe8affb9e683f9869b7456cec239188b4ac4428e31bdadea8837
title: Mobile App Configuration for Ratings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_ratings_database_schema_metadata_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_ratings_database_schema_metadata_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09276aec2871c600b5011afe5e3933c89edaddd88914e95bb73a63956f659501
description: Create object metadata cache configuration for supported Ratings objects in the Life Sciences for Customer Engagement mobile app. Generate a metadata cache to package the object metadata cache configuration into a downloadable metadata cache that the mobile app can use for online and offline access.
products:
  - Life Sciences
release: "264"
---
# Mobile App Configuration for Ratings

Create object metadata cache configuration for supported Ratings objects in the Life Sciences for Customer Engagement mobile app. Generate a metadata cache to package the object metadata cache configuration into a downloadable metadata cache that the mobile app can use for online and offline access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Configure object metadata cache configuration for these objects.

 
| Object | Type |
| --- | --- |
| Account | Data |
| ProviderAcctTerritoryInfo | Data |
| LifeSciMarketableProduct | Data |
| ContactPointAddress | Data |
| PrvdAccountUserGroupInfo | Data |
| Group | Data |
| GroupMember | Data |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Generate a metadata cache after you create these configurations. This step is critical because it makes sure that the mobile app accesses the latest metadata definitions, including any schema changes for supported objects.

#### See Also

- [Add Ratings Layout to the Account Record Page](https://help.salesforce.com/s/articleView?id=ind.lsc_ratings_add_ratings_layout_record_page.htm&release=264.0.0&type=5 "Show visual insights about account activity by adding the ratings layout to healthcare professional (HCP) and healthcare organization (HCO) accounts. Embed the Ratings component to the custom tab in the Lightning page and link it to the configured layout.")
- [Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.")
- [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.")