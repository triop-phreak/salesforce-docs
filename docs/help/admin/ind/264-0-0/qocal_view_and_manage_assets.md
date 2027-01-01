---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 645e4ad602781721c43bd75796e1fe740e630450ba8183511dc014e466a46acd
title: Manage Assets in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_view_and_manage_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_view_and_manage_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48da114578e28070663b82c5d1715dc5ee506e9a2f598a2408f8262ef1b37621
description: To track and oversee your purchased products, use the Assets tab on account and contract pages to view and edit asset records. From this centralized view, you can perform essential lifecycle tasks like changing renewal terms or enabling auto-renewal. Transaction Management copies the auto-renewal status to subsequent stages, such as copying the status from a contract's assets to corresponding quote line items.
products:
  - Revenue Cloud
release: "264"
---
# Manage Assets in Revenue Cloud

To track and oversee your purchased products, use the Assets tab on account and contract pages to view and edit asset records. From this centralized view, you can perform essential lifecycle tasks like changing renewal terms or enabling auto-renewal. Transaction Management copies the auto-renewal status to subsequent stages, such as copying the status from a contract's assets to corresponding quote line items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108685e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108685e73 ">To view accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108685e73 ">View on Account</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108685e73 ">To view contracts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108685e73 ">View on Contract</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108685e73 ">To manage assets and use the Managed Asset Viewer component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108685e73 ">
              <p>Manage Revenue Cloud user permission set</p>
              <p> AND </p>
              <p style="margin-bottom:0;">Read, Create, Edit, and Delete
                on Assets</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

The Manage Revenue Cloud user permission is granted to users via a permission set. Confirm that the permission set includes a permission set license that enables the Manage Revenue User system permission, such as the Revenue Cloud User permission set license.

Review the asset state period and specific asset actions to understand the history and the current status of your products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Selecting the checkbox in the Managed Assets header selects only the currently loaded assets.

1. From the App Launcher, find and select **Accounts** or **Contracts**.
2. Select a record.
3. Open the Assets tab.
4. To open the side panel and view asset details, click an asset name.
5. To edit an asset, click ![Show Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_show_menu_button.jpg) corresponding to the asset, and then click **Edit**.
6. Edit the fields and save your changes.
7. To see the asset state period and asset actions, click ![Show Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_show_menu_button.jpg) corresponding to the asset, and then click **View**.

For more information, see [How Lifecycle Management Works](https://help.salesforce.com/s/articleView?id=sales.lifecycle_mgmt_objects_and_process.htm&type=5&language=en_US)

#### See Also

- [View Applicable Rates for Individual Assets](https://help.salesforce.com/s/articleView?id=ind.um_track_usage_with_unified_dashboard.htm&type=5&language=en_US)