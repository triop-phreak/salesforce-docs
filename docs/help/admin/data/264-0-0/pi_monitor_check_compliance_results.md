---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c712f2072909da03c0c88e736ed08cadb0746cbba17c77aee4bf7a520a4e509
title: View Compliance Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_check_compliance_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b38dfbb9575f6cee928723915b899265724e7d2d49a2f025e7d3f445890e569
description: See compliance check outcomes in a dashboard widget. Compliance results are available as a tile, a table, or a chart.
release: "264"
---
# View Compliance Results

See compliance check outcomes in a dashboard widget. Compliance results are available as a tile, a table, or a chart.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>.</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d5622e50">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5622e50 ">To view compliance results:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5622e50 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Run a compliance check. See [Run a Compliance Check](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_run.htm&release=264.0.0&type=5 "Operationalize a control by assigning it to an event log. creates a compliance rule and checks every case in the log automatically.").

Choose the widget that fits how you want to read the results: a tile for a single summary metric, a table to list violations or cases, or a chart to compare controls.

1. Add a compliance tile.
    1. In a dashboard, add a tile and set the **Stats type** to **Compliance**.
    2. Click **Edit**, select the control, and choose what to show, such as compliant and non-compliant case counts, percentages, or the violation count.
2. Add a compliance table.
    1. Add a table and set the **Table type** to **Compliance**.
    2. Select **Violations** to view by control, or **By cases** to view case IDs.
    3. Click **Edit**, select the controls, and click **OK**.
        
        To investigate a case, click the investigate arrow to open it in Process Discoverer.
3. Add a compliance chart by setting the chart's X-axis to **Compliance**, clicking **Edit**, and selecting the controls.

Set the timeframe for each widget as user-defined dates, a predefined interval (year, semester, quarter, month, or week), or a relative timeframe such as This Year.

Next, [Investigate Violating Cases](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_investigate.htm&release=264.0.0&type=5 "The Violations page lists every case that failed a compliance check. Open a violation to see why the case failed.").