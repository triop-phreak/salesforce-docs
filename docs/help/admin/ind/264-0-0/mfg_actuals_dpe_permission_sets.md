---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8f6358fbc707a278d93493af16a762746543cae99220ed328202f47828f6df0
title: Assign Permission Sets to Users for Using the Actuals Calculation Prebuilt App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_actuals_dpe_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_actuals_dpe_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 431ca0557a3b24a8b0752e5269b3342b57d0ef70e4ae4b5cff47feb7be2c73df
description: After you deploy the Actuals Calculation Field and Permission Set package in your org, assign the Data Processing Engine Based Actuals Calculation for Sales Agreements permission set to your users as required. Make sure you assign the permission to the admin users and integration users at a minimum.
products:
  - Manufacturing
release: "264"
---
# Assign Permission Sets to Users for Using the Actuals Calculation Prebuilt App

After you deploy the Actuals Calculation Field and Permission Set package in your org, assign the Data Processing Engine Based Actuals Calculation for Sales Agreements permission set to your users as required. Make sure you assign the permission to the admin users and integration users at a minimum.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57836e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57836e63 ">To assign permissionn sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57836e63 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, search for and then select **Permission Sets**.
2. Select the **Data Processing Engine Based Actuals Calculation for Sales Agreements** permission set.
3. Click **Manage Assignments**.
4. Click **Add Assignments**.
5. Select the checkboxes next to the user records, and click **Assign**.
6. Click **Done**.