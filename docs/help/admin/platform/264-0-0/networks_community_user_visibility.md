---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 841defe0563aadeb14cdfe5667a8b84a949d7c09ebb124777d971633c0b64413
title: Control User Visibility in Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_community_user_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_community_user_visibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33d6d9ebf136d8b03d6f39001cf3cd4f263f85e8f7d8b21605906fb77bb4d93a
description: Change your org’s settings to control your Experience Cloud site’s user visibility for authenticated members and guest users.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Control User Visibility in Your Experience Cloud Site

Change your org’s settings to control your Experience Cloud site’s user visibility for authenticated members and guest users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59546e64">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59546e64 ">To edit sharing settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59546e64 ">Manage Sharing</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59546e64 ">To set up user visibility in a specific site:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59546e64 ">
            <p>Create and Set Up Experiences</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Is a member of the site</p>
          </td>

        </tr>
      </tbody>
    </table>

1. From Setup, enter Sharing Settings in the Quick Find box, then select **Sharing Settings**.
2. Click **Edit** in the Organization-Wide Defaults area.
3. Enable **Portal User Visibility** or **Site User Visibility** based on your org’s needs.
4. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note To view record names in lookup fields and system fields, such as Created By and Last Modified By, select the **Require permission to view record Names in lookup fields** checkbox. Then enable the View All Lookup Record Name permission in custom profiles or permission sets for users who must see record names in all lookup and system fields, regardless of sharing settings.

You can manage user visibility and guest user visibility on a site-by-site basis.

1. From Setup, enter Digital Experiences in the Quick Find box, then select **Digital Experiences** | **All Sites**.
2. Click **Workspaces** for the site you’d like to access.
3. Click **Administration** | **Preferences**.
4. Select the **See other members of this site** or **Let guest users see other members of this site** checkboxes based on your site’s needs.
5. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note To see user profile photos for other users in your site, select the **See other members of this site** or **Let guest users see other members of this site** checkboxes. User profile photos display in feeds by default.