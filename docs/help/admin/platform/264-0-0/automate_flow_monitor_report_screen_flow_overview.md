---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 521174f7a9c20b41db091d797127b020fe4f072261a35f169333f1534e09e082
title: Screen Flows Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_monitor_report_screen_flow_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_monitor_report_screen_flow_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e800d25837dd1cf63fcc92ca6f45eb7da5a8689058894c614ab278f449049559
description: "See who’s running the screen flows that you build. From the Reports tab, use the Sample Flow Report: Screen Flow to discover flow interview execution counts and screen duration times and to review the status of a flow interview."
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Screen Flows Report

See who’s running the screen flows that you build. From the Reports tab, use the Sample Flow Report: Screen Flow to discover flow interview execution counts and screen duration times and to review the status of a flow interview.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d235784e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d235784e61 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d235784e61 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d235784e61 ">To view other users' flow log data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d235784e61 ">View All Data</td>

          </tr>
        </tbody>
      </table>

![The Sample Flow Report: Screen Flows report showing flow runs, the time users took to complete various screen flows, and the status of interviews.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_monitor_report_screen_flow.png)

The Sample Flow Report: Screen Flow tracks active flows that are still in progress and completed flows. Use this custom report to discover information about your screen flows. For example, you can see who’s running a screen flow that you created and get a better understanding of its adoption. Also, you can compare how quickly teams complete their tasks with flows versus without them. Metrics like these provide insights into whether the business can benefit from more process automation.

To display the Sample Flow Report: Screen Flow report, Salesforce adds the Screen Flows custom report type and report to orgs that haven’t reached their org limit for the number of custom report types. For more information on custom report types, see [Custom Report Types](https://help.salesforce.com/s/articleView?id=xcloud.reports_report_type_setup.htm&type=5&language=en_US).

## Limits and Limitations

Understand the limits and limitations of the Screen Flows custom report.

### Limits

- The Flow Interview Log Entries object generates a log record for each screen flow that’s active in the last 31 days.
- The limit for the Flow Interview Log Entries object is 7 million log records a month, for the previous 31 days.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note Orgs rarely reach the monthly limit. If they do, Salesforce stops logging metrics for new flows. However, if a flow interview is happening when the limit is reached, Salesforce tracks metrics for the flow interview. Salesforce automatically deletes all logs that are older than 31 days, even for orgs that haven’t reached the limit.

### Limitations

- By default, the Sample Flow Report: Screen Flows report is visible to all users. However, each user can only see information about the flows that they’re the running user for. Only users with the View All Data permission can see other users’ flow log data. The report uses data from the new Flow Interview Logs and Flow Interview Log Entries primary objects. To give users permission to see information about flows run by other users, use sharing settings to grant access to the Flow Interview Logs object. For more information, see [Set Share Settings](https://help.salesforce.com/s/articleView?id=service.hrsc_security_share_settings.htm&type=5&language=en_US).
- Orgs with a custom report type with the same API name or a report with the same report type name don’t receive the Screen Flows custom report type. If your org doesn’t receive the report, create a custom report type by using the Flow Interview Logs and Flow Interview Log Entries objects. Users can then create custom reports by using the custom report type.

## View Screen Flow Usage

Grant access to the Flow Interview Logs object through the sharing settings so that users can view information about flows run by other users.

1. From the App Launcher, in the Quick Find box, enter report, and then click **Reports**.
2. Click **Public Folders**.
3. Find and select **Sample Flow Report: Screen Flow**.
    
    The report displays flow interviews that ran within a specified date range for the Flow Interview Logs and Flow Interview Log Entries objects. By default, the results are sorted by flow API name and interview status. The results include the total time and the average time that users spent on a flow screen. The results also include the number of flow interview log records generated for a flow within the reporting period.
4. To change how the report is sorted or to report on different fields, edit the report. For more information, see [Edit or Delete a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_manage_report_type.htm&type=5&language=en_US).
5. If you don’t see all of your flows, change the date filter to a wider range.
    
    The default date range is the last 7 days, and the maximum range is the last 31 days.
6. To restrict view access to the report, move it to a different folder.

#### See Also

- [_Salesforce Help_: Custom Report Types](https://help.salesforce.com/s/articleView?id=xcloud.reports_report_type_setup.htm&language=en_US)
- [_Salesforce Help_: Edit or Delete a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_manage_report_type.htm&language=en_US)
- [_Salesforce Help_: Set Share Settings](https://help.salesforce.com/s/articleView?id=service.hrsc_security_share_settings.htm&language=en_US)