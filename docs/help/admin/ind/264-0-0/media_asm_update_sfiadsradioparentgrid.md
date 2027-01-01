---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c683645cb1f5016b8ef20102331f094fe3d0910eed94ae45faab501b34f00df
title: Update the sfiAdsRadioParentGrid Flexcard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_update_sfiadsradioparentgrid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_update_sfiadsradioparentgrid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9309a214fc53e8af36f30e4017e677bc8c97702822393f7d2267dc7b7a08cf3
description: The sfiAdsRadioParentGrid Flexcard references the sfiAdsRadioPaginationHandler Lightning Web Component, by default. Replace sfiAdsRadioPaginationHandler with sfiAdsCustomRadioPaginationHandler.
products:
  - Media
release: "264"
---
# Update the sfiAdsRadioParentGrid Flexcard

The sfiAdsRadioParentGrid Flexcard references the sfiAdsRadioPaginationHandler Lightning Web Component, by default. Replace sfiAdsRadioPaginationHandler with sfiAdsCustomRadioPaginationHandler.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102298e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102298e53 ">To create, read, update, and delete Omnistudio components</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102298e53 ">OmniStudio Admin</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **OmniStudio FlexCards**.
2. Open **sfiAdsRadioParentGrid**.
3. Replace the sfiAdsRadioPaginationHandler Lightning Web Component with the sfiAdsCustomRadioPaginationHandler Lightning Web Component.
    
    Make note of the attributes assigned to sfiAdsRadioPaginationHandler
4. Add all the attributes that were assigned to sfiAdsRadioPaginationHandler to sfiAdsCustomRadioPaginationHandler.
5. Save your changes and activate the Flexcard.