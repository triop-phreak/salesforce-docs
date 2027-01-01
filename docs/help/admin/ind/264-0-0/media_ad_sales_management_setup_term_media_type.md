---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7a6538608fc3ce90188cee3b316faa49fbe01d6b21a9c61cfa4963d5cddbc84
title: Configure Media Type for Term-Based Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_term_media_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_term_media_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a92373e381bcadf7a49ae18a295f11e9776cfa85d159eb482b5bfb8fb46a64b
description: Term-based products use the Subscription Services media type, which media planners select when they build a media plan. To make that media type available, create an ad availability view configuration record that includes it. The configuration controls which media types appear in the ad availability view. After you add the media type, your sellers can find and add term-based products.
products:
  - Media
release: "264"
---
# Configure Media Type for Term-Based Products

Term-based products use the Subscription Services media type, which media planners select when they build a media plan. To make that media type available, create an ad availability view configuration record that includes it. The configuration controls which media types appear in the ad availability view. After you add the media type, your sellers can find and add term-based products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49222e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49222e38 ">To configure media type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49222e38 ">Media Cloud Designer</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Ad Availability View Configurations**.
2. Open the ad availability view configuration record that you created to configure the media types.
3. Edit the Configuration Value field and add the Subscription Services media type as shown in this sample snippet:
    
    ```json
    {
    "Linear": ["TV","Linear","Linear TV","Radio","Local TV","National TV"],
    "Digital": ["Digital"],
    "Subscription Services": ["Subscription Services"]
    }
    ```
4. Save your changes.