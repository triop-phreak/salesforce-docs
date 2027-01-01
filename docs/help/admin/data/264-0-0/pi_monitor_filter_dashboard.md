---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a70b7d79538d321e596d410a641a308f302acdcb563563e982879aa1344cd98
title: Filter a Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_filter_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_filter_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a52da674c9ef00103871ff84c93452177f3a01821abce2b22755527a54c73201
description: Focus a dashboard on the cases that matter by applying filters to its widgets or quick filters while you view it.
products:
  - Data 360
release: "264"
---
# Filter a Dashboard

Focus a dashboard on the cases that matter by applying filters to its widgets or quick filters while you view it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d23278e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23278e55 ">To filter a dashboard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23278e55 ">Filter logs</td>

          </tr>
        </tbody>
      </table>

Create a dashboard and add widgets to it. See [Create a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_create_dashboard.htm&release=264.0.0&type=5 "A dashboard brings the KPIs and metrics that matter most into a single view, so you can track the health of a process and act on issues as they emerge. Build a dashboard across one or more event logs from scratch, from your KPIs and metrics, or from a template, and tailor it to what you need to monitor.") and [Adding Dashboard Widgets](https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets.htm&release=264.0.0&type=5 "Widgets show the KPIs, metrics, and process statistics that you want to monitor on a dashboard. Each widget has a widget type that fits what you want to show and a data source that supplies its data.").

Filter a dashboard to focus on a subset of cases. Apply a filter to keep the focus as part of the dashboard's configuration, or apply a quick filter to explore the data temporarily while you view the dashboard.

## Apply a Filter

Apply a filter to a single widget or to every widget that uses a particular log. These filters are part of the dashboard's saved configuration.

Filter a single widget for more precise control over the data that widget shows. For example, filter a number-of-cases widget to display only the cases where rework occurred in the Analyze Claim activity, rather than all process cases. Filter a log at the data source level to affect every widget that uses that log. For example, apply a data source-level filter so that widgets showing claims management cases display only cases that lasted more than two months.

1. Filter the data in a single widget.
    1. Click the widget, and then open the **Source** tab.
    2. Click **\+ Filter**, build the filter, and click **OK**.
        
        The widget updates to show the filtered result. Consider changing the widget's title to reflect that a filter is applied.
2. To remove a widget-level filter, click the **Delete** icon.
3. To filter every widget that uses a particular log.
    1. Click the **Filter** icon, click **Filter**, and select the log.
    2. Build the filter and click **OK**.
        
        The filter applies only to widgets that use the selected log. Widgets that use other logs aren't affected.
4. To restore the full data, click the **Filter** icon, click **Clear**, and select the log.
5. To apply a global filter from a chart widget, select one or more data points, such as a column or donut segment, and click **Filter**. To apply the filter, select **Remove** or **Retain**.

## Apply a Quick Filter

A quick filter narrows a dashboard to a subset of cases while you view it, without changing its saved configuration. Apply a quick filter to any data source used in the dashboard, and all widgets that use that data source update with the filter. For example, on a claims management dashboard, apply a quick filter to focus on claims from a specific channel.

Quick filters are designed for fast, exploratory analysis:

- They apply in view mode, aren't saved when you close the dashboard, and are automatically cleared when you switch the dashboard to edit mode.
- They're view-only: they don't appear in the Filter window and aren't included in the dashboard's global filters.
- Because the filter state is encoded in the dashboard's URL, share a filtered view by copying the URL. Anyone with access to the dashboard can use the URL to view the filtered dashboard after they authenticate.

Quick filters are propagated when you navigate from a dashboard to Process discoverer, or from Process discoverer to a dashboard, which creates a parent-child relationship between them. You can also apply quick filters from Process discoverer.

1. Open the dashboard in **View** mode and click the **Quick filters** icon.
2. If the dashboard uses more than one log, select the log to filter.
3. Use the case attribute dropdown lists to keep or remove the cases that match each attribute value, and then click **Apply**. For example, keep only the cases from an online channel.
    
    The affected widgets update, and each shows a **Quick filter** icon.

To remove one attribute's filter, open the **Quick filter** panel, click the **Undo** button on that attribute, and click **Apply**. To remove all quick filters, click **Clear all**.