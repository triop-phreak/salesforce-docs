---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67f2b8be59c541886afbce0a0add2c96bbad7274508238b0609b309a82fe44b5
title: Assign Permissions for CRM Analytics App for Complaint Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_assign_permissions_for_crm_analytics_app_for_complaint_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_assign_permissions_for_crm_analytics_app_for_complaint_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27597fd2532a6c3ec0c03e89f52af140699da7b2a9e217cd51be929d357f545f
description: Enable users to create, edit, and view the CRM Analytics app for Complaint Management by assigning the relevant permissions.
products:
  - Financial Services
release: "264"
---
# Assign Permissions for CRM Analytics App for Complaint Management

Enable users to create, edit, and view the CRM Analytics app for Complaint Management by assigning the relevant permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150494e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150494e60 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150494e60 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click the profile that you’re editing.
3. Click **Permission Set Assignments**, and then click **Edit Assignments**.
4. Select the RI for Fins Admin permission set.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note You can see the RI for Fins Admin permission set only if you’ve enabled the RevenueIntelligenceFins license in your org.
5. Click **Add**, and then click **Save**.
6. Repeat these steps for all users who create, edit, and view the Analytics app for Complaint Management.