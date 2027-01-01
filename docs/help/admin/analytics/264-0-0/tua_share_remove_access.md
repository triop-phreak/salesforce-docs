---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9045acffd9058bfa945633a72df9848ce4a3f3e26e17b37016c445b86896dcd
title: Remove Access for Assets in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_share_remove_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_share_remove_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87ccc8a530441778c7281d906ef303830da3df8c47e1680dc914b25db7e6d312
description: Remove access to a workspace, dashboard, visualization, or semantic model so that users can no longer view or edit that asset in Tableau Next. You can remove access for individual users, and you can restrict the general access for the asset so that only users who are individually added can access the asset.
products:
  - Tableau Next
release: "264"
---
# Remove Access for Assets in Tableau Next

Remove access to a workspace, dashboard, visualization, or semantic model so that users can no longer view or edit that asset in Tableau Next. You can remove access for individual users, and you can restrict the general access for the asset so that only users who are individually added can access the asset.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42772e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42772e56 ">To remove access:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42772e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

## Remove access for individual users

1. On a workspace, dashboard, visualization, or semantic model, click **Share**.
2. On the Manage Access tab, next to a user’s name, select the permission role.
3. Select **Remove Access**, then click **OK**.
4. Click **Done** to close the share options.

## Restrict general access for all users

1. On a workspace, dashboard, visualization, or semantic model, click **Share**.
2. On the Manage Access tab, for General Access, select **Restricted**.
3. Click **Done** to close the share options.

On assets with restricted access, only the users listed under Users with Access can view the asset.