---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76632af715e8a18390297b9eae71d980053000b020ae3ccaca128b8d4cefcb8d
title: Media Plans for Amended Advertisement Campaign Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_orders_amend_learn.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_orders_amend_learn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7e121f673292ecf22e4a038c2bca1195454563239ed25a2d949307622bda33c
description: A new media plan is created when an ad operations specialist amends an activate advertisement campaign offer. The behavior of media plans that are created for amended orders differ from media plans that are created during the quoting phase of advertisement campaigns.
products:
  - Media
release: "264"
---
# Media Plans for Amended Advertisement Campaign Orders

A new media plan is created when an ad operations specialist amends an activate advertisement campaign offer. The behavior of media plans that are created for amended orders differ from media plans that are created during the quoting phase of advertisement campaigns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Records and Lifecycle of Media Plans for Amended Orders

When a media plan is created for an amended order, the same of records are created for the media plan as the original media plan for which the order was initially created. The media plan for the amended order is also associated with same opportunity as the original media plan. This means that the media plan consists of the same ad placements and services of the original media plan. The configuration of the ad placements and services are the same as the original media plan.

The admin can set up a configuration that sets Amended as the status of amended orders and the status of media plans that are created for amended orders. If you see that the status of orders remain as Activated after amendment and the status of the new media plan is set to Draft, check with your admin about quote and order statuses for order amendments. See [Create Ad Availability View Configuration Records for Amended Orders](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_add_amend.htm&release=264.0.0&type=5 "After a media planner or sales rep activates an advertisement campaign order, an ad operations specialist can initiate an amendment from the order record page. Salesforce then creates an amended media plan that includes the information from the standard line item fields in the original media plan. If ad quote lines and their child records are included in the context definition, they're copied from the original media plan to the new media plan. To set the original quote and order to the Amended status, admins create an Ad Availability View Configuration record. To copy custom quote line item fields from the original media plan to the amended one, can create another such record.").

After a media plan is created for an amended order, the media plan goes through the same lifecycle as any other media plan. So, the ad operations specialist performs tasks such as adding and removing ad placement and services, configuring ad placements and services, sending media plans for approvals, and generating contracts for media plans. After the media plan is approved and the advertiser or agency has signed off on the contract, the ad operations specialist can create an order for the media plan. To learn about how to work with media plans, see [Manage Media Plans for Advertisement Campaigns](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan.htm&release=264.0.0&type=5 "Media planners create media plans for advertisement campaigns of advertisers and agencies. Media plans contain the ad placements that the publisher plans to serve on its media properties based on the objective of the advertisement campaigns. Media plans include ad placement details such as availability, pricing, delivery settings, attributes, ad spaces and creatives, and targeting criteria. Based on the timelines, size, and requirements of the campaigns, media planners can create multiple media plans for a campaign.").

## Behavior of Media Plans for Amended Orders

The media plan that's created for an amended order inherits the name of the original media plan for which the amended order was created and the name also includes the phrase 'Amended Quote'. This naming construction helps ad operations specialists identify media plans for amended orders and the original media plan that the new media plan is based on. and the original . The original action type of quotes created for media plans of amended orders is set to Amend. The Amend original action type drives the behavior of media plans that are created for amended orders. If the admin has configured the reference decision tables to drive the behavior of media plans for amended orders, then the media planners aren't able to change pricing model of ad placements. To learn about the rules of the reference decision tables, see [Media Plan Customization Decision Table Hierarchy and CSV Files](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table_csv.htm&release=264.0.0&type=5 "Before admins create decision tables to control the quick actions for ad placements and the Line Item Configuration settings in media plans, the admins must prepare of set of .csv files that drive the configuration of the decision tables.").