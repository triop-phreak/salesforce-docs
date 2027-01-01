---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d109ab7948569ef1d6cad23e81448ccd21cd05f3c8ac5d1a5437193a5d016eb3
title: Assign User Permissions for Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 437f612b6d3698a19bb25032ccd378a7b18609749e93e612bbf3db68530b75cb
description: Review the supported permissions for Flexible Hierarchies. Then learn how your product handles permissions and how to assign them.
products:
  - Financial Services
release: "264"
---
# Assign User Permissions for Flexible Hierarchies

Review the supported permissions for Flexible Hierarchies. Then learn how your product handles permissions and how to assign them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d236162e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d236162e68 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d236162e68 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

To set up and use Flexible Hierarchies, Salesforce admins and users need these permission sets and the Access Actionable Relationship Center user permission. Typically, a Salesforce admin assigns the permission sets and the user permission.

The permission sets include these user permissions.

 
| Permission | Description |
| --- | --- |
| View Flexible Hierarchies | View flexible hierarchies. |
| Manage Flexible Hierarchies | Create, edit, validate, and delete flexible hierarchies that you build without rules. |
| Manage Rule-Based Flexible Hierarchies | Create rule-based flexible hierarchies, and run sync rules to update them. |
| Configure Flexible Hierarchies | Set up flexible hierarchies, define hierarchy types, configure and validate the rules that Salesforce uses to build rule-based hierarchies. |

1. From Setup, in the Quick Find box, find, and select **Users**.
2. Select a user.
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. To assign these permission sets to the relevant user, select the permission set under Available Permission Sets, and click **Add**. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d236162e201-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d236162e201-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d236162e201-option" id="d236162e212">Permission Set Name</th>

            <td style="vertical-align:top;" headers="d236162e201-desc d236162e212">Description</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d236162e201-option" id="d236162e221">
              <p>Flexible Hierarchy Admin</p>
            </th>

            <td style="vertical-align:top;" headers="d236162e201-desc d236162e221">Create and update hierarchy types. Create and update hierarchies by using hierarchy
              types.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d236162e201-option" id="d236162e233">
              <p>Flexible Hierarchy Manager</p>
            </th>

            <td style="vertical-align:top;" headers="d236162e201-desc d236162e233">Create and update hierarchies by using hierarchy types.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d236162e201-option" id="d236162e245">
              <p>Flexible Hierarchy User</p>
            </th>

            <td style="vertical-align:top;" headers="d236162e201-desc d236162e245">View flexible hierarchies on a record details page.</td>

          </tr>
        </tbody></table>
5. Save the changes.