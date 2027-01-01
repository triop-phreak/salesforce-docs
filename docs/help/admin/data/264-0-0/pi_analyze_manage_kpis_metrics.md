---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e97c4d3370c9ef6d3caf4022463f233f117f22253403c02fc58b5aae9b8b900
title: Manage KPIs and Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_manage_kpis_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_manage_kpis_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1d8be797d0694e3f875e8713b96638114c63895e7b9985c5c2e423d7e20f959
description: From the KPIs & Metrics tab, manage the KPIs and metrics you've created. Subscribe to a KPI to get notified when it breaches its target, and download and upload configuration files to reuse KPIs and metrics across logs without rebuilding them from scratch. Delete the ones you no longer need.
products:
  - Data 360
release: "264"
---
# Manage KPIs and Metrics

From the KPIs & Metrics tab, manage the KPIs and metrics you've created. Subscribe to a KPI to get notified when it breaches its target, and download and upload configuration files to reuse KPIs and metrics across logs without rebuilding them from scratch. Delete the ones you no longer need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d28536e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28536e55 ">To manage KPIs and metrics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28536e55 ">Edit KPIs</td>

          </tr>
        </tbody>
      </table>

To create KPIs and metrics from scratch, see [Create KPIs and Metrics](https://help.salesforce.com/s/articleView?id=data.pi_analyze_create_kpis_metrics.htm&release=264.0.0&type=5 "Build metrics to calculate values from your event log data, and create KPIs that measure those values against a target. You define both in the KPIs & Metrics Center and show them in dashboards to monitor process performance.").

## Get KPI Breach Notifications

Subscribe to a KPI to get notified when an update to the underlying log or an edit to the KPI changes its fulfillment. Timely notifications help you respond quickly to deviations.

1. In the KPIs & Metrics page, select the KPI, right-click, and select **Notifications**.
    
    Alternatively, select the KPI and click the **Bell** icon in the toolbar.
2. Turn on the notifications you want.
    
    To turn on email notifications, contact your Salesforce account executive.

## Delete a KPI or Metric

Remove KPIs and metrics you no longer need from the KPIs & Metrics Center.

1. In the KPIs & Metrics page, right-click the KPI or metric and click **Delete**.
2. To delete several at once, select their checkboxes and click **Delete**.
    
    When you delete a KPI or a metric, Apromore checks whether you use the asset as a data source in any dashboard. If you link the asset to one or more dashboards, Apromore blocks the deletion and shows an error message listing the dependent dashboards. To delete a linked asset, remove it as a data source from all dependent dashboards, and then delete the asset again.