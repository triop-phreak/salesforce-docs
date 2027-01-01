---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65ad04442d2e4c74ab1521c0a19d8d619a46565bbb37f94b342c91a630ea370e
title: Monitor Important Metrics with the CRM Analytics Watchlist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_home_watchlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_home_watchlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 070e88d42f52b1f771991f9bf54c5e3ceeeebe703b025073f910633bb783b441
description: The CRM Analytics Watchlist gives users the advantage of capturing and tracking up to 20 KPIs across different dashboards, plus historical trending. No more switching between dashboards to see what has changed, and track your metrics all in one place.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Monitor Important Metrics with the CRM Analytics Watchlist

The CRM Analytics Watchlist gives users the advantage of capturing and tracking up to 20 KPIs across different dashboards, plus historical trending. No more switching between dashboards to see what has changed, and track your metrics all in one place.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114013e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114013e70 ">To manage a watchlist:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114013e70 ">Use CRM Analytics</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note [Enable Dashboard Views](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_enable_dashboard_views.htm&release=264.0.0&type=5 "Enable this feature to allow each CRM Analytics user to create their own unique views of a dashboard. By default, this feature is enabled for your org. If the feature is disabled and you re-enable it, all previously created views are available.") must be on to use Watchlists. The feature is enabled by default. Review the referenced document for more information about the feature.

1. Access the Watchlist. The Watchlist (1) is located on the CRM Analytics Home page where you get a full, personalized list of metrics. Click any metric to view its values (2), and timeline chart (3).
    
    ![Watchlist page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_watchlist_full.png)
2. Add a dashboard item to the Watchlist. Each user can save up to 20 metrics to their Watchlist.
    
    1. Open the dashboard that contains the item to watch.
    2. Locate the item’s dashboard widget.
    3. Click the widget dropdown menu and click Add to Watchlist.
    4. Type in name for the Watchlist metric.
    5. Under Change Format, click the radio button to define how changes are tracked.
    6. Click Save.
    
    ![Add dashboard asset to Watchlist.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_watchlist_add.png)
    
    ![New metric properties.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_watchlist_properties.png)
3. Delete a Watchlist metric. You have the control to remove metrics from the Watchlist when they’re no longer needed.
    1. On the Watchlist, click the metric dropdown menu.
    2. Click Delete from the menu.
    3. Click Delete on the confirmation screen.
        
        ![Deleting metric from Watchlist.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_watchlist_delete.png)
4. Edit a Watchlist metric. Watchlist metric properties can be modified at any time.
    1. On the Watchlist, click the metric dropdown menu.
    2. Click Edit from the menu.
    3. Make changes to the metric.
    4. Click Save.
5. Get item information from a Watchlist. Watchlist metrics also include last snapshot date, snapshot frequency, date metric was added, and source dashboard.
    1. On the Watchlist, click the metric dropdown menu.
    2. Click Show Details from the menu.
    3. Click the X to close the Show Details window when finished.
6. Changing metric order. You can organize Watchlist metrics in any desired order. This is especially useful when viewing metrics from My Analytics.
    
    1. Click the Watchlist tab from CRM Analytics home.
    2. Click Change Order at the bottom of the metrics listing.
    3. Click and hold a metric, and drag it to its new position.
    4. Release the metric.
    5. Click Save.
    
    ![Changing metric order.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_watchlist_move.png)

Manage and Track Your Metrics: Tips, Limits, and Limitations

Add and monitor dashboard items on the Watchlist while keeping these tips and limitations in mind.

- Watchlist metrics can only come from dashboards you have access to.
- The Watchlist can only display an item’s metric value starting from the time it was added.
- If access to a dashboard is lost, then restored, your metric remains on the Watchlist but it doesn’t fill in any gaps.