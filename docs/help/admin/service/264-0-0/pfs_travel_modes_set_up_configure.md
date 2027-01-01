---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b7064c0fd97e410e0af6b9aa803e084f1f9f564dd3080cbc4638b3e90d020f1
title: Configure Travel Modes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_travel_modes_set_up_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_travel_modes_set_up_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 141ecf27af5791e0ca786c8dd082dcd8333cb0f434f3ed9c97b7b59f77edee37
description: Configure your Travel Modes settings and assign user permissions.
products:
  - Field Service
release: "264"
---
# Configure Travel Modes

Configure your Travel Modes settings and assign user permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in Lightning Experience and Salesforce Classic in these editions where Field Service is enabled: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75288e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75288e63 ">To enable travel modes: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75288e63 ">Customize Application </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75288e63 ">To view travel modes: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75288e63 ">
              <p>Read on travel modes </p>
              <p>OR</p>
              <p>Field Service Admin</p>
              <p>OR</p>
              <p>Field
                Service Call Center Rep</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Field Service Dispatcher</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75288e63 ">To create, update, or delete travel modes: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75288e63 ">Edit on travel modes</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75288e63 ">To assign a travel mode to a service territory or service territory member:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75288e63 ">Edit on service territory and/or service territory member</td>

          </tr>
        </tbody>
      </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**. Next, click **Service Territory** or **Service Territory Member**, and then scroll to the Page Layouts section.
2. Click **Page Layouts**, and then click **FSL Service Territory Layout** or **FSL Service Territory Member Layout**.
3. Click **Edit**, drag the **Travel Modes** field to the page layout, and then save your changes.