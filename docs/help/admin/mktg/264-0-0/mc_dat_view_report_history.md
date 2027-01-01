---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6aefc3c946231ab315eeca109228bfcadf5cf572571d1c8952e2a0c92d6ae8c6
title: View Report History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_view_report_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_view_report_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a18a8bc292d74a80a3420b6825b2960f50c3864c4c95469b376559bba765306
description: You can use the report history to monitor your reports. The report history log displays a list of all the times the report ran. And it provides information about each report execution, such as whether the run was successful and the start and end dates of the execution. You can also download report outputs.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# View Report History

You can use the report history to monitor your reports. The report history log displays a list of all the times the report ran. And it provides information about each report execution, such as whether the run was successful and the start and end dates of the execution. You can also download report outputs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports and Intelligence Reports Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50995e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50995e57 ">To create and edit reports</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50995e57 ">Schedule / “Create &amp; Edit”</td>

          </tr>
        </tbody>
      </table>

1. Select the **Reports** tab.
2. Select a report, and then click **History**. A list appears with all the report executions. Each time a report runs, a new job is executed and a new row appears in the list.
3. If you want to perform actions on a specific log, select the row of the log.
4. Perform one of the following:
    
    - **Edit** — To edit the report’s configuration settings.
    - **Delete** — To delete a log from the list.
    - **Refresh** — To refresh the history log, which can be useful if you ran a report and the status changed.
    - **Download** — To download the report output.
    - **Run Now** — To run the same report again.
    - **Rerun Now** — To run the same job again.

To get more information on report execution, use the following link:

- **[Review Report Execution Information in Intelligence Reports](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_view_report_execution_information.htm&release=264.0.0&type=5)**  
    When a report runs in Intelligence Reports for Engagement, you can see a list of all the report executions. Each time a report runs, a new job is executed and a new row appears in the list.