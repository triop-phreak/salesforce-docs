---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02eb896a0ee585f4b5f2d7dbed7a7a841a4144f6e8d924e06bf49225f048f618
title: Create Media Plans for Order Amendment in Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_orders_amend_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_orders_amend_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ba22c88e146b0f0cb78dd6e486e645654fc09416ee468bfc6e00fe23fb81d52
description: After an order is activated for an advertisement campaign, the ad operations specialist can make changes to preflight and in-flight media plans based on factors such as advertiser or agency feedback, campaign performance, or pricing changes.
products:
  - Media
release: "264"
---
# Create Media Plans for Order Amendment in Advertising Sales Management

After an order is activated for an advertisement campaign, the ad operations specialist can make changes to preflight and in-flight media plans based on factors such as advertiser or agency feedback, campaign performance, or pricing changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25890e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25890e65 ">To amend an order for an advertisement campaign:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25890e65 ">
              <p>InitiateAmendment API permission set</p>
              <p>AND</p>
              <p>Assetize Order permission
                set</p>
              <p>AND</p>
              <p>Create Orders from Quotes permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Media Cloud Runtime permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the advertisement campaign order that you want to amend.
2. Click **Create Amend Quote**.
    
    An asynchronous process is executed to create the media plan for the amended order. A notification is sent after the asynchronous process creates the media plan.