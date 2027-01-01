---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f860058595fe8ae7405097c41769333a8f12426a026d8cf310ab5a598d43fc6
title: Assign Permissions for Financial Services Cloud Console Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_console_apps_std_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_console_apps_std_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ffe18f7c8140f793b1f1ddd420e4b7f54b1239525e7874289576c8efb8c2bc7
description: Assign permission sets to users to access the standard console apps for retail banking, commercial banking, and wealth management.
products:
  - Financial Services
release: "264"
---
# Assign Permissions for Financial Services Cloud Console Apps

Assign permission sets to users to access the standard console apps for retail banking, commercial banking, and wealth management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>,&nbsp;<strong>Enterprise</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d125294e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125294e69 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125294e69 ">
              <p>Assign Permission
                Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click a user’s name.
3. Under Permission Set Assignments, click **Edit Assignments**.
4. Assign these permission sets based on the console apps that you plan to use: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d125294e132-option">Console App</th>

            <th style="vertical-align:bottom;text-align:left;" id="d125294e132-desc">Permission Set</th>
          </tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d125294e132-option" id="d125294e145">Retail Banking</th>

            <td style="vertical-align:top;" headers="d125294e132-desc d125294e145">
              <p>Industry Service
                Excellence</p>
              <p>AND</p>
              <p>OmniStudio
                Admin</p>
              <p>AND</p>
              <p>Financial
                Services Cloud Extension OR FSC Service OR FSC Foundation</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d125294e132-option" id="d125294e169">Commercial
              Banking and Wealth Management</th>

            <td style="vertical-align:top;" headers="d125294e132-desc d125294e169">
              <p>Industry Sales Excellence</p>
              <p>AND</p>
              <p>OmniStudio Admin</p>
              <p>AND</p>

              <p>Financial Services Cloud Extension OR FSC Foundation OR FSC Sales</p>

            </td>

          </tr>
        </tbody></table>