---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65576cde541cb81e0563a36938d6c124b9c262e4746f35ae18a190391c0bc48d
title: Show Data 360 Segment Details in the Targeting Window
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_data_360_target_segments_show_data_360_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_data_360_target_segments_show_data_360_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b98c86c8d1e45b33df324f7058fdef3d0c1415b2015585d03265c30bdf1f4c4
description: Add read-only columns for Data 360 segment metadata to an Audience Segment category in the media plan targeting window. For example, display audience size and the Data 360 segment ID so that media planners can compare segments before selecting them.
products:
  - Media
release: "264"
---
# Show Data 360 Segment Details in the Targeting Window

Add read-only columns for Data 360 segment metadata to an Audience Segment category in the media plan targeting window. For example, display audience size and the Data 360 segment ID so that media planners can compare segments before selecting them.

### Required Editions

Before you begin:

- Obtain the code of the target category that shows the audience segment values.
- Confirm that each field exists on the ad target segment value object and that users have read access to it. Salesforce displays blank values for a column for an inaccessible or nonexistent field.
- Make sure that you have access to create or edit the ad availability view configuration records.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Media Cloud—Advanced.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d69617e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69617e78 ">To show the segment details:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69617e78 ">Media Cloud Designer</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important Ad Targeting with Data 360 Audience Segments is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

1. From the App Launcher, find and select **Ad Availability View Configurations** .
2. Click **New**, and add a name for the record.
3. For the configuration key, enter:
    
    `additional-targeting-column-<SegmentCode>` Replace <SegmentCode> the code of the target category.
4. For the configuration value, enter a JSON array containing an API name and label for each field to appear. You can configure up to three extra columns.
    
    To show audience size, enter:
    
    ```
     [{"apiName": "AudienceSize", "label": "Audience Size"}]
    ```
    
    To show audience size and the Data 360 segment ID, enter:
    
    ```json
      [
       {"apiName":"AudienceSize","label":"Audience Size"},
      {"apiName":"DataCloudSegmentIdentifier","label":"Data 360 Segment ID"}
      ] 
    ```
5. Activate and save the record.
6. Close and reopen the targeting window to load the configuration.