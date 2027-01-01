---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 942689d08fa3f42e97618abe653e867fd8c2897adadc6a061fb9eb1d1e632012
title: Edit the Style of the Radio Spot Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_edit_style_radio_spot_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_edit_style_radio_spot_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93821e9f46bf1455c4f88d04c88f576c331df667fd2a27de497a9894f897670b
description: The adOmniCss.css component is an unmanaged text file that you can edit, to customize the style of the radio spot calendar.
products:
  - Media
release: "264"
---
# Edit the Style of the Radio Spot Calendar

The adOmniCss.css component is an unmanaged text file that you can edit, to customize the style of the radio spot calendar.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18772e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18772e53 ">To use Media Cloud advanced features</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18772e53 ">MediaCloudPlus Runtime</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Static Resources, and select it.
2. Click **adOmniCss.css**, and to download the file, click **View File**.
3. Open the file in a text editor on your local system.
4. Modify the contents of the adOmniCss.css file to define the style of the radio spot calendar.
    
    For example, assume that you use these custom classes to set up the spot calendar: spot-calendar-red and spot-calendar-blue. To show spot-calendar-red as red, and spot-calendar-blue as blue on the spot calendar, add this code snippet in the file:
    
    ```
    .spot-calendar-red {
    background-color: red !important;
    }
    
    spot-calendar-blue {
    background-color: blue !important;
    }
    ```
5. Save your changes to the file. Don't alter the filename.
    
    Don't alter the filename.
6. Upload the updated file to your Advertising Sales Management org.
    1. On the adsOmniCss Static Resource page, click **Edit**.
    2. Upload the updated file from your local system, and save your changes.

The spot calendar on the media planning grid now reflects the style changes included in the adsOmniCss.css file.