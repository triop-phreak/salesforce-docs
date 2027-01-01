---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea6b39bb384cce71d4aa9c4d3958267e04d84c10808a8e46465414760a851c5e
title: Configure the Audience Segment Category for Data 360 Segments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_data_360_target_segments_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_data_360_target_segments_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfc7556e933285b131ce86f2cac1f09dc5860f312227b748d2994cfe1453caff
description: Identify the target category where the Get Data Cloud Segments for Targeting invocable action inserts and updates Data 360 segment values. By default, the action uses a target category named Audience Segment. Create an override configuration when the category has another name or location, or when your org has multiple Audience Segment categories.
products:
  - Media
release: "264"
---
# Configure the Audience Segment Category for Data 360 Segments

Identify the target category where the Get Data Cloud Segments for Targeting invocable action inserts and updates Data 360 segment values. By default, the action uses a target category named Audience Segment. Create an override configuration when the category has another name or location, or when your org has multiple Audience Segment categories.

### Required Editions

Before you begin, obtain the record ID of the category that you want to use.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Media Cloud—Advanced.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d94473e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94473e66 ">To configure audience segment category:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94473e66 ">Media Cloud Designer</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important Ad Targeting with Data 360 Audience Segments is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

1. From the App Launcher, find and select **Ad Availability View Configurations** .
2. Click **New**, and add a name for the record.
3. For the configuration key, enter:
    
    `ASM-DC-Integration-AudienceSegmentCategoryOverrideId`
4. For configuration value, enter the record ID of the ad target category segment record that is to contain the Data 360 audience segment values.
5. Save the record.
6. Close and reopen the targeting window to load the configuration.

The invocable action trims the configuration value and uses the specified category. If the value is blank or missing, the action uses the first category named Audience Segment. If it can't resolve a category, the action doesn't save the segments and returns an error.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important The configuration key is case-sensitive. When an override record and a category named Audience Segment both exist, the override record takes precedence.