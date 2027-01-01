---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 472011a9ab4a34c22711d6cf7695314befab05eff72624e148c60351473cd718
title: Grant Channel Account Managers and Partner Users Access to Partner Fund Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_market_dev_claim_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_market_dev_claim_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f5497ccd63fec13cf22516fdf5f01a29ea0fa945c8a2e804683405f3ea4ef55
description: Create a permission set for your channel account manager (CAM) or financial department so they can manage and approve and reimburse fund claims. Create another permission set for your partner users so they can submit fund claims.
products:
  - Experiences
release: "264"
---
# Grant Channel Account Managers and Partner Users Access to Partner Fund Claims

Create a permission set for your channel account manager (CAM) or financial department so they can manage and approve and reimburse fund claims. Create another permission set for your partner users so they can submit fund claims.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26247e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26247e70 ">To create permission sets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26247e70 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26247e70 ">To assign permission sets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26247e70 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

Create two permission sets. Grant Create, Read, Update, and Delete permissions on Fund Claims to the channel manager. Grant channel partner users Create, Update, and Read on Fund Claims.

1. From Setup, enter Permission in the Quick Find box, then select **Permission Sets**.
2. Click **New**.
3. Create a permission set for the channel account manager.
4. Select the channel account manager profile for the type of user that this permission set is assigned to for one of your permission sets.
5. Create a permission set for the partner user, giving them only Create, Read, and Update access to Fund Claims.