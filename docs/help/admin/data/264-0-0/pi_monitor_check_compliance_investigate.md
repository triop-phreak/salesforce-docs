---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a8df4078fc980592745b401067af837a452c8abe6b940b10e81b7211361a124
title: Investigate Violating Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_check_compliance_investigate.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_investigate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e437dcb4f3bd5432a30c3f10180fdc11c98b916329978d7b890f07896b54fa5c
description: The Violations page lists every case that failed a compliance check. Open a violation to see why the case failed.
release: "264"
---
# Investigate Violating Cases

The Violations page lists every case that failed a compliance check. Open a violation to see why the case failed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>.</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d26730e50">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26730e50 ">To investigate violating cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26730e50 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Run a compliance check that records violations. See [Run a Compliance Check](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_run.htm&release=264.0.0&type=5 "Operationalize a control by assigning it to an event log. creates a compliance rule and checks every case in the log automatically.").

For each violation, the Violations page shows the log name, control name, case ID, and violation date. How you drill into a violation depends on the control type: template-based controls open a Case Investigation page, and filter-based controls highlight the matching events.

1. In the Compliance Center, click **Violations**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
    
    Note To narrow the list, click **Add filters**, select **Log** or **Control**, choose the items, and click **Select**.
2. For a template-based control, double-click a violation row to open the Case Investigation page.
    1. Review the summary of the conditions that weren't met and view the values in the **Case data** section.
    2. Click a condition to inspect it and use the **Rows** and **Columns** checkboxes to show only the affected rows and columns, or clear both to show the entire case.
3. For a filter-based control, double-click a violation row and click the filter criteria to show only the matching events.
    
    highlights the relevant timestamps that show why the control was violated.

To delete a violation, right-click it and select **Delete**, or click the delete icon in the toolbar.