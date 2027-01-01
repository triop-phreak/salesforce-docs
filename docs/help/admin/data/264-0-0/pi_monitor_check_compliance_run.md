---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19721fc3cf85a31ee76baa81109ec5c5373882126db73ec94eea6804c0d9119c
title: Run a Compliance Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_check_compliance_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 294e4d3d83b3ae6e7db528d5f2b114841814ec6cab1b4fe2fe26eddf16221d49
description: Operationalize a control by assigning it to an event log. creates a compliance rule and checks every case in the log automatically.
release: "264"
---
# Run a Compliance Check

Operationalize a control by assigning it to an event log. creates a compliance rule and checks every case in the log automatically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>.</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d24103e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24103e52 ">To run a compliance check:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24103e52 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Create a control. See [Create Risks, Obligations, and Controls](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_create.htm&release=264.0.0&type=5 "Create the compliance items that represent your rules. A control defines the rule that checks; risks and obligations describe the objectives a control supports.").

When you assign a control to a log, creates a compliance rule and runs the compliance check automatically in the background. Checks also rerun when a compliance rule changes or an event log updates.

1. Select the control and click the **Assign process logs** icon, or right-click the control and select **Assign process logs**.
2. Click **Add**, click the folder icon, and select the event log to monitor.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
    
    Note If the control applies to a subpopulation, click the pen icon to define the population filter, and then click **OK**. For a filter-based control, click the pen icon to define the filter that retains the cases that violate the control.
3. Fill in the control template parameters based on your log data, and click **OK**.
    
    runs the compliance check in the background, records any violations, and shows them on the **Violations** page.

To run a check manually, select the control and click the **Run compliance check** icon. To reuse a rule on another log with the same schema, select the control, click **Assign to log**, click the copy icon, select the target logs, adjust the rule values, and click **OK**.

Next, [View Compliance Results](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_results.htm&release=264.0.0&type=5 "See compliance check outcomes in a dashboard widget. Compliance results are available as a tile, a table, or a chart.").