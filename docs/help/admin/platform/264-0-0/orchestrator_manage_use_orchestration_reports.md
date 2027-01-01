---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a334e42006a9331a4a411cff3d8db9048f3b84698d7f38818cb6b050bac6606e
title: Use Orchestration Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_manage_use_orchestration_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_use_orchestration_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83b4c3bf7a630824dfbdac800d14cccf1e5507cff7ac191623798f2e924ef765
description: Use sample Flow Orchestration reports to track orchestration usage. Sample reports include Orchestration Runs, Orchestration Stage Runs, Orchestration Step Runs, Orchestration Work Items, and Orchestration Run Logs. These sample reports are based on the Orchestration Runs Spring ’24, Orchestration Stage Runs Spring ’24, Orchestration Step Runs Spring ’24, Orchestration Work Items Spring ’24, and Orchestration Run Logs Spring ’24 custom report types.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Use Orchestration Reports

Use sample Flow Orchestration reports to track orchestration usage. Sample reports include Orchestration Runs, Orchestration Stage Runs, Orchestration Step Runs, Orchestration Work Items, and Orchestration Run Logs. These sample reports are based on the Orchestration Runs Spring ’24, Orchestration Stage Runs Spring ’24, Orchestration Step Runs Spring ’24, Orchestration Work Items Spring ’24, and Orchestration Run Logs Spring ’24 custom report types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100081e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100081e61 "> To create, edit, and delete reports in public and private folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100081e61 ">
              <ul>
                <li>Report Builder<p>OR</p>
                </li>

                <li>Report Builder (Lightning Experience)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Orchestration reports aren’t added to your org when it has the maximum number of defined custom reports.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note If a sample report is deleted, you can’t regenerate it.

Sample orchestration reports are public reports. The reports only show work items assigned directly to a user. To view work assignments for groups or queues that the user belongs to, change the filter to show all work items assigned to them.

The custom report types for Flow Orchestration include enhanced sObject relationships. With these relationships you can add related objects to your reports and create composite reports. Enhanced relationships also make it possible to use Flow Orchestration reports in dashboards.

You can customize the sample reports or create your own reports from the custom report types by adding related objects. For example, create a report based on the Orchestration Runs custom report type and add Orchestration Stage Runs as a related object. All fields from Orchestration Stage Runs then become available as selectable columns alongside orchestration run fields. You can show orchestration run data and orchestration stage run data together in the same report. Similarly, you can add Orchestration Step Runs to access step-level details, or Orchestration Work Items to include work item information.

1. In the Reports list view, click **Public Reports**.
2. In the Search public reports box, enter orchestration.
    
    The five sample orchestration reports are listed.
    
    ![A list of the Flow Orchestration sample reports in the Public Reports list view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/orchestrator_sample_reports.png)
3. To customize a sample report, edit the relevant report.

#### See Also

- [_Salesforce Help_: Build a Report in Lightning Experience](https://help.salesforce.com/s/articleView?id=analytics.reports_build_lex.htm&language=en_US)
- [_Salesforce Help_: What are some common report limits?](https://help.salesforce.com/s/articleView?id=analytics.faq_reports_common_limits.htm&language=en_US)