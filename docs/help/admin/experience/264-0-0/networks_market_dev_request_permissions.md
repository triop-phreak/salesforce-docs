---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbe036f948d94477debe1089bed8e16f67941bcbec447f32e5c141e5c76c90b8
title: Grant Channel Account Managers and Partner Users Access to Partner Fund Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_market_dev_request_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_market_dev_request_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe9a5c41d708f1f8ccdd9434a93ea59e22898c4f9bc6a81d170fdc5f1f9a8626
description: Create a permission set for your channel account manager (CAM) or financial department so they can manage and approve fund requests. Create another permission set for your partner users so they can submit fund requests.
products:
  - Experiences
release: "264"
---
# Grant Channel Account Managers and Partner Users Access to Partner Fund Requests

Create a permission set for your channel account manager (CAM) or financial department so they can manage and approve fund requests. Create another permission set for your partner users so they can submit fund requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66202e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66202e70 ">To create permission sets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66202e70 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66202e70 ">To assign permission sets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66202e70 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

Create two permission sets. Grant Create, Read, Update, and Delete permissions on Fund Requests to the channel manager. Grant channel partner users Create, Update, and Read on Fund Requests.

1. From Setup, enter Permission in the Quick Find box, then select **Permission Sets**.
2. Click **New**.
3. Create a permission set for the channel account manager.
4. Select the channel account manager profile for the type of user that this permission set is assigned to for one of your permission sets.
5. Create a permission set for the partner user, giving them only Create, Read, and Update access to Fund Requests.