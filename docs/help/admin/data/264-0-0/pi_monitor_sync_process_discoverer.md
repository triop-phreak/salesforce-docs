---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1693a9bee50d2ebc3167f2f24ad44517d12e7f698ed7d294174a1bd48882950e
title: Investigate a Dashboard Metric in Process Discoverer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_sync_process_discoverer.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_sync_process_discoverer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 267e26dac2f069eda4da6a27e122a33fbba09ebd9777085cbbe786d500dfbc77
description: When a dashboard metric raises a question, open the underlying log in Process discoverer to investigate the process, with filters synchronized between the dashboard and Process Discoverer.
products:
  - Data 360
release: "264"
---
# Investigate a Dashboard Metric in Process Discoverer

When a dashboard metric raises a question, open the underlying log in Process discoverer to investigate the process, with filters synchronized between the dashboard and Process Discoverer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d7482e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7482e55 ">To investigate a dashboard metric in Process discoverer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7482e55 ">View dashboards</td>

          </tr>
        </tbody>
      </table>

Create a dashboard and add widgets to it. See [Create a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_create_dashboard.htm&release=264.0.0&type=5 "A dashboard brings the KPIs and metrics that matter most into a single view, so you can track the health of a process and act on issues as they emerge. Build a dashboard across one or more event logs from scratch, from your KPIs and metrics, or from a template, and tailor it to what you need to monitor.") and [Adding Dashboard Widgets](https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets.htm&release=264.0.0&type=5 "Widgets show the KPIs, metrics, and process statistics that you want to monitor on a dashboard. Each widget has a widget type that fits what you want to show and a data source that supplies its data.").

When a dashboard metric raises a question—such as a spike in case duration—open the underlying log in Process discoverer to investigate the process flow, and go the other way to see how a Process discoverer filter affects your dashboard metrics. When you open one from the other, Apromore synchronizes the two browser tabs as a parent and a child: the parent's filters always propagate to the child, and filters you add to the child after it opens propagate back to the parent.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note A filter that was saved on the dashboard propagates to the synchronized Process Discoverer tab, but appears grayed out there and can't be edited. You can't create grandchild relations: after you open a child tab from a parent, you can't open a third synchronized tab from that child.

## Open Process Discoverer from a Dashboard

Start from a dashboard metric and investigate the underlying process in Process Discoverer. The dashboard is the parent tab, and Process discoverer is the child.

For example, a dashboard widget shows the performance trend of rejected claims based on the Claims Management Log, and you notice that the average case duration for rejected claims peaks in June 2020. To find the root cause, investigate the event log in Process Discoverer.

1. In the dashboard, click the **Discover process** icon.
    
    Apromore displays the logs used as data sources in the dashboard.
2. Select the log to investigate, such as the Claims Management Log.
    
    Process discoverer opens in a new tab with the dashboard's filters applied—for example, the rejected cases.
3. Apply more filters in Process discoverer and click **OK**.
    
    For example, focus on cases that took more than two weeks to complete.
    
    Process discoverer updates to reflect the new filter. The dashboard widgets that use the same log also refresh automatically to reflect the added filters.

## Open a Dashboard from Process Discoverer

Start from a filtered log in Process discoverer and see how the filter affects your dashboard metrics. Process discoverer is the parent tab, and the dashboard is the child.

For example, you're visualizing a Claims Management event log in Process discoverer and filter it to retain only long-running claims—those with a case duration of 14 days or more. To see the monthly average duration over time for those long-running cases, open a dashboard that uses the same event log.

1. In the Process discoverer toolbar, click the **Dashboard** icon.
2. Select the dashboard to open, such as a Performance chart dashboard that uses this event log.
    
    The dashboard opens in a new tab. Widgets that use the same log show the Process discoverer filter applied—for example, the 14-days-or-more filter.