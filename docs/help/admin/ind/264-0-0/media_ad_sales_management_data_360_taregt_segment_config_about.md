---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a3e9748bb38670228c549dca5645f50ad138c78f7e45b85fddfe6c68a3f2a45
title: Data 360 Target Segment Integration (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_data_360_taregt_segment_config_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_data_360_taregt_segment_config_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d646636de00ba1f8fa995d05fc8ea45aff8268bfd12791f63e09da60c1140463
description: Use first-party audience segments from Data 360 when you define targeting for media plan line items in Advertising Sales Management. The integration fetches segment information from Data 360 and stores the values needed for targeting in Advertising Sales Management.
products:
  - Media
release: "264"
---
# Data 360 Target Segment Integration (Beta)

Use first-party audience segments from Data 360 when you define targeting for media plan line items in Advertising Sales Management. The integration fetches segment information from Data 360 and stores the values needed for targeting in Advertising Sales Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Media Cloud — Advanced.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important Ad Targeting with Data 360 Audience Segments is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

The integration uses the Get Data Cloud Segments for Targeting invocable action to query market segments. You can call the action from a flow or Apex and filter the query by segment status, data space, last-modified date, and pagination values. This approach supports the default data space and other data spaces that the running user can access.

For each eligible market segment, the action inserts or updates an ad target segment value record under the Audience Segment target category. The Data 360 market segment ID identifies an existing value during later runs, which prevents duplicate values under the same category. The action also stores the latest segment member count as the audience size.

In the targeting window, you can show up to three more fields from Ad Target Segment Value, including audience size and Data 360 segment ID, as read-only columns. To show these fields, create the corresponding Ad Availability configuration records. Media planners can use this information to compare audience segments before selecting them for a line item.

- **[Set Up a Data Cloud One Companion Connection](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_data_360_target_segments_connector_setup.htm&release=264.0.0&type=5)**  
    Before you configure the Data 360 integration for Media Cloud, set up a Data Cloud One companion connection between your Media Cloud org and the Data 360 home org where your data and services reside. This trusted connection gives Media Cloud access to the Data 360 capabilities and data required by the integration. Establishing the connection first ensures that Media Cloud can locate, authorize, and communicate with the correct Data 360 instance.
- **[Use the Get Data Cloud Segments for Targeting Invocable Action](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_data_360_taregt_segment_invocable_action.htm&release=264.0.0&type=5)**  
    Use the Get Data Cloud Segments for Targeting invocable action in Flow or Apex to fetch Data 360 segments. Then, create or update the ad target segment values.
- **[Configure the Audience Segment Category for Data 360 Segments](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_data_360_target_segments_config.htm&release=264.0.0&type=5)**  
    Identify the target category where the Get Data Cloud Segments for Targeting invocable action inserts and updates Data 360 segment values. By default, the action uses a target category named Audience Segment. Create an override configuration when the category has another name or location, or when your org has multiple Audience Segment categories.
- **[Show Data 360 Segment Details in the Targeting Window](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_data_360_target_segments_show_data_360_details.htm&release=264.0.0&type=5)**  
    Add read-only columns for Data 360 segment metadata to an Audience Segment category in the media plan targeting window. For example, display audience size and the Data 360 segment ID so that media planners can compare segments before selecting them.