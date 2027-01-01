---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d543565b7f5b5097b809cb12dfb83b51b8416b6d5ac8615a2cd09f1b19bf4e23
title: Create a KPI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_create_kpi.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_create_kpi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 647da3a1103178d4b8d8512cfc7023854fe3e88bb74986879bd6317fcb5f9c65
description: Track whether your process meets, approaches, or breaches a performance target. Add the KPI to a dashboard to monitor it over time, and use root cause analysis to investigate breaches.
products:
  - Data 360
release: "264"
---
# Create a KPI

Track whether your process meets, approaches, or breaches a performance target. Add the KPI to a dashboard to monitor it over time, and use root cause analysis to investigate breaches.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d18888e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18888e55 ">To create KPIs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18888e55 ">Edit KPIs</td>

          </tr>
        </tbody>
      </table>

A KPI pairs a value with a target and reports whether your process meets, approaches, or breaches that target. Create a KPI in the KPIs & Metrics Center. For an overview of KPIs, their parts, and metrics, see [Create KPIs and Metrics](https://help.salesforce.com/s/articleView?id=data.pi_analyze_create_kpis_metrics.htm&release=264.0.0&type=5 "Build metrics to calculate values from your event log data, and create KPIs that measure those values against a target. You define both in the KPIs & Metrics Center and show them in dashboards to monitor process performance.").

1. Open the KPIs & Metrics Center.
    
    - In the Apromore Portal, click **KPIs & Metrics**.
    - From an event log, right-click the log and select **KPIs**.
    
    To view the KPIs tied to a log in Process discoverer, click the **Manage KPIs** icon.
2. Select **Add new**\>**KPI**.
3. If you opened the KPIs & Metrics Center from the Portal, select the log to apply the KPI to and click **Select log**.
    
    If you opened the Center from an event log, the log is already selected.
    
    The New KPI window opens.
4. Enter a name for the KPI. Optionally, add a description.
5. Define the population. Keep **Entire log**, or select **Filter**, click the **Edit** icon, and define a filter in the Filter log window.
6. Define the condition.
    
    - For a case-level KPI, select **Case-level**. Then, in the **Filter** dropdown menu, select a pre-existing filter, such as **Case duration is less than or equal to**, and enter a value and unit, such as 90 **Days**. For a complex condition, select **Filter**, click the edit icon, and define the condition in the Filter log window. The KPI value is the number or percentage of cases that meet the condition.
    - For a process-level KPI, set the KPI population to **Entire log**, select **Process-level**, and select an existing metric from the dropdown menu or click **Add Metric** to build one. The KPI value is the metric value, compared to the target.
7. Set the target.
    
    Select one of these types, and set its values. For an overview of the target types and when to use each, see [Create KPIs and Metrics](https://help.salesforce.com/s/articleView?id=data.pi_analyze_create_kpis_metrics.htm&release=264.0.0&type=5 "Build metrics to calculate values from your event log data, and create KPIs that measure those values against a target. You define both in the KPIs & Metrics Center and show them in dashboards to monitor process performance.").
    
    For a case-level KPI, to enter target values as a percentage of cases instead of raw numbers, first select **Show as percentage**. This option applies to all target types.
    
    Basic
    
    From the **Condition** dropdown menu, select an operator: less than (<), less than or equal to (≤), equal to (=), greater than (>), or greater than or equal to (≥). In the **Value** field, enter the threshold.
    
    Range with min/max
    
    Enter a lower bound in the **Greater than** field and an upper bound in the **Less than** field, such as 80% to 100%.
    
    Mean + tolerance
    
    Enter a mean and a tolerance percentage of that mean. The tolerance extends above and below the mean to define the range. For example, a mean of 90 with a tolerance of 5% defines the range from 90 − 5% to 90 + 5%, or 85.5 to 94.5.
    
    Custom
    
    Click **Add value** to add a range, up to four ranges. Click the **Delete** icon (X) to delete a range, and click **Invert target** to flip the icon for a range.
8. Create the KPI.
    
    The KPI appears in the KPIs & Metrics Center.

After you create a KPI, add it to a dashboard to monitor it over time. See [Adding Dashboard Widgets](https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets.htm&release=264.0.0&type=5 "Widgets show the KPIs, metrics, and process statistics that you want to monitor on a dashboard. Each widget has a widget type that fits what you want to show and a data source that supplies its data."). To investigate why a KPI breaches its target, use root cause analysis. See [Perform Root Cause Analysis](https://help.salesforce.com/s/articleView?id=data.pi_analyze_root_cause_analysis.htm&release=264.0.0&type=5 "Identify which attributes in your process are most strongly associated with KPI violations so you can target improvements where they'll have the most impact.").

#### See Also

- [Discover the Process Model](https://help.salesforce.com/s/articleView?id=data.pi_visualize_discover_process_model.htm&release=264.0.0&type=5 "Generate a process map or Business Process Model and Notation (BPMN) model from your event log and explore it by using overlays, perspectives, abstraction settings, and filters.")
- [Manage KPIs and Metrics](https://help.salesforce.com/s/articleView?id=data.pi_analyze_manage_kpis_metrics.htm&release=264.0.0&type=5 "From the KPIs & Metrics tab, manage the KPIs and metrics you've created. Subscribe to a KPI to get notified when it breaches its target, and download and upload configuration files to reuse KPIs and metrics across logs without rebuilding them from scratch. Delete the ones you no longer need.")