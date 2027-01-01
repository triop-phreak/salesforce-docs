---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9407cf017611b0877c342884c756d709403a3062c13759e5806e60b85c63a3b
title: Create a New Version of Your Salesforce App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/s1_maintain_create_new.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.s1_maintain_create_new.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 854862b4a39af1c6044947737bd94b172d0a594f0e2b7eff337bef2abe30ae01
description: When you want to edit the visual appearance of an app that’s already been published, you have to create a version of the app. For example, you can create a version of your app if you want to change the visual appearance with a new app icon and branding assets.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Create a New Version of Your Salesforce App

When you want to edit the visual appearance of an app that’s already been published, you have to create a version of the app. For example, you can create a version of your app if you want to change the visual appearance with a new app icon and branding assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3570e89">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3570e89 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3570e89 ">Manage mySalesforce Apps</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Mobile Publisher in the Quick Find box, then select **Mobile Publisher**.
2. Click **Continue** next to the listing for the iOS or Android app for which you want to create a version.
3. Click **Create New Version**.
    
    Salesforce creates a draft of the app and copies over the existing information and assets to the new draft version.
4. Update the necessary fields or upload revised branded assets.
5. Click **Submit**.

Request a binary of the app and make sure you or your tester thoroughly reviews the updates. If everything looks good, see [Submit the App for Approval](https://help.salesforce.com/articleView?id=s1_branded_apps_submit_approval.htm&language=en_US) to get your updated branded app published.