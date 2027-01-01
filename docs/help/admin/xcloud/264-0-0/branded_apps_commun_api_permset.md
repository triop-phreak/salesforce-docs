---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1da18f8861db7f211ee06b8437109d58c86093285c112df65ae7040fdda56fc
title: Create a Permission Set and Grant API Enabled Access (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_commun_api_permset.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_api_permset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff28217704b78cf19047b5e60579b8c6066c97666845fa4c79f642f892c304ab
description: You can create a permission set to grant users the API Enabled Access user permission if they don’t already have it enabled.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Create a Permission Set and Grant API Enabled Access (Optional)

You can create a permission set to grant users the API Enabled Access user permission if they don’t already have it enabled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7527e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7527e60 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7527e60 ">Manage mySalesforce Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7527e60 ">To create and modify a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7527e60 ">Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

A permission set lets you grant API Enabled access to user profiles so they can receive push notifications when using your branded app.

If you’ve already created a permission set, you can skip to step 3.

1. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets** and click **New**.
2. Create a name for the permission set, and select your org’s user license then click **Save**.
3. Go to the System section and select **System Permissions**, then click **Edit**.
4. Select **API Enabled** and click **Save**.
5. Select the permission set and click **Manage Assignments** and then **Add Assignments**.
6. Select the check boxes next the names of the users you want assigned to the permission set, and click **Assign**.

If users are already logged into the app, they must relogin to receive push notifications. You can force your users to relogin by revoking their tokens to the app.