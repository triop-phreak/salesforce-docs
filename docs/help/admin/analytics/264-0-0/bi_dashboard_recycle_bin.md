---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31f00a49555fba8a86da898f247bfa44da74ea92f8eda8bd4188fda414a4978e
title: Recycle and Restore CRM Analytics Dashboards and Lenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_recycle_bin.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_recycle_bin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2d85f85bf6ae0e6e8e0fa22c3c9b506ce93efbcb47b01940a8ed66ce5e4f823
description: When you delete a dashboard or lens, it moves to the Recycle Bin instead of disappearing for good. You have 30 days to restore it to its original state before it's permanently gone.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Recycle and Restore CRM Analytics Dashboards and Lenses

When you delete a dashboard or lens, it moves to the Recycle Bin instead of disappearing for good. You have 30 days to restore it to its original state before it's permanently gone.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80675e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80675e73 ">To print CRM Analytics dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80675e73 ">Use CRM Analytics</td>

          </tr>
        </tbody>
      </table>

Deleting a dashboard or lens sends it to the Recycle Bin, where it's safe for 30 days. While an asset sits in the Recycle Bin, its subscriptions and notifications pause, so no one receives updates from a deleted asset. Restore the asset to bring it back exactly as it was and resume its subscriptions and notifications. After 30 days in the Recycle Bin, CRM Analytics removes the asset permanently.

**Subscriptions, Notifications, and Watchlists**

- **Widget Subscriptions.** If a dashboard has widget subscriptions, you can't move it to the Recycle Bin or permanently delete it until you remove those subscriptions.
- **Slack Subscriptions.** Starting in Winter ’27, moving a dashboard or lens with a Slack subscription to the Recycle Bin hides the subscription and automatically restores it when you restore the asset. In earlier releases, moving the asset to the Recycle Bin permanently deleted its Slack subscriptions.
- **Watchlists.** When you delete a dashboard or lens, its watchlist entries are detached without notification. Unlike subscriptions and notifications, watchlist entries don't come back when you restore the asset. Add the asset to your watchlist again.
- **Notifications and Subscriptions Limits.** Notifications and subscriptions in a Recycle Bin asset are hidden, but they still count against your org's notification and subscription limits. Permanently delete the asset to free up that capacity.

**Visibility, Search, and Packaging**

- **Search and Navigation.** Recycle Bin assets don't appear in Global Search, Analytics Studio search, Favorites, or Collections. They appear in the Recent Items list, but opening them throws an error.
- **Packaging.** Recycle Bin assets cannot be included in packages. Adding an active dashboard to a package and then moving it to the Recycle Bin will cause package installation to fail.
- **API Access.** REST API requests for a Recycle Bin asset return a 404 response. Metadata API calls can't retrieve a Recycle Bin asset, and attempts to update one return an error stating that the dashboard is in the Recycle Bin.

**Dependencies and Permanent Deletion**

- **App/Folder Deletion.** Permanently deleting an app or folder permanently deletes everything inside it, including assets already in the Recycle Bin.
- **Datasets.** You cannot delete a dataset if a dashboard depends on it, even if that dashboard is in the Recycle Bin. You must permanently delete the dependent dashboard from the Recycle Bin first.

## Move a Dashboard or Lens to the Recycle Bin

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note You can move a lens to the Recycle Bin the same way, from the lens's Action menu.

1. Open the dashboard or lens that you want to remove and click **Edit**.
2. From the Action menu, select **Move to Recycle Bin**.
    
    The dashboard moves to the Recycle Bin, and its subscriptions and notifications pause.
    
    ![Selecting Move to Recycle Bin from the dashboard action menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_recycle_bin.png)

## Restore a Dashboard or Lens from the Recycle Bin

1. On the Home page, open the Recycle Bin panel.
2. Find the dashboard or lens that you want to bring back.
3. Select **Restore**.
    
    The asset returns to its original state, and its subscriptions and notifications resume.
    
    ![Restore menu in the Recycle Bin.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_recycle_bin_2.png)