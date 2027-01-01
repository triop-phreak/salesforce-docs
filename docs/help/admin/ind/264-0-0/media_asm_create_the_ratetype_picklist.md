---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01f2a51e0a09c6914bab574c416c84141a4c0163e438b57777510ade0c51c510
title: Create the RateType Picklist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_the_ratetype_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_the_ratetype_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f099c72d44d8db3ac650516752ee421745f450ee70679b4baf54b366016cfbb4
description: "The RateType picklist defines the values that you can select for ad placements. Create a picklist for each media type: Digital, Radio, Print, and TV."
products:
  - Media
release: "264"
---
# Create the RateType Picklist

The RateType picklist defines the values that you can select for ad placements. Create a picklist for each media type: Digital, Radio, Print, and TV.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118000e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118000e53 ">To access Media Cloud advanced features</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118000e53 ">MediaCloudPlus Runtime</td>
          </tr>
        </tbody>
      </table>

This table lists the picklist name and code according to media type.

  
| Media Type | Picklist Name | Code |
| --- | --- | --- |
| Digital | Digital Ad Rate Type | ADS-DG-RATETYPE |
| Print | Print Ad Rate Type | ADS-PRINT-RATETYPE |
| TV | TV Ad Rate Type | ADS-TV-RATETYPE |
| Radio | Radio Ad Rate Type | ADS-RD-RATETYPE |

1. From the App Launcher, find and select **Vlocity Product Designer**.
2. Create a picklist, and enter the information for the rate type picklist.
3. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example

For example, to create a Rate Type picklist for digital ad placements, enter these details when you create the picklist:

- Picklist name: Digital Ad Rate Type
- Code: ADS-DG-RATETYPE
- Data type: Text
- Active: Select this option
- Effective From: Specify a date.