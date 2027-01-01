---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22cbbbac6fac847c027c28e0bf679b0c6c8bc5a86229b46ddb80d7a1a1d97aa3
title: Provide Users Access to the Consumer Goods Cloud for Sales App Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_admin_task_assign_users_permission_sets_cgc_sales_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_admin_task_assign_users_permission_sets_cgc_sales_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cc3f84cd7aea6ae5f991c832a178e34e153c6e227c485662aaa0ae207b199ee
description: Assign permission sets to admins and users based on their required level of access to the Consumer Goods Cloud for Sales app.
products:
  - Consumer Goods
release: "264"
---
# Provide Users Access to the Consumer Goods Cloud for Sales App Users

Assign permission sets to admins and users based on their required level of access to the Consumer Goods Cloud for Sales app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions where Consumer Goods Cloud Sales OR Consumer Goods Cloud Sales and Service is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84151e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84151e63 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84151e63 ">
              <p>Assign Permission Sets </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user and in the Permission Set Assignments section, click **Edit Assignments**.
3. Move these required permission sets from the Available Permission Sets list to the Enabled Permission Sets list.
    
    - Consumer Goods Cloud Service (OR) Consumer Goods Cloud Sales and Service (based on the permission sets assigned to the logged in user)
    - CGCloud Sales User OR CGCloud Retail Sales User
    - OmniStudio User
    - Action Plans
    - Industries Visit
    - CGCloud Processing Services
    - Industries Sales Excellence
    - Penny Perfect Pricing
    - OmniStudio Runtime
    - Knowledge User
    - Actionable Segmentation
    - Actionable Segmentation Engagement
4. Save your changes.