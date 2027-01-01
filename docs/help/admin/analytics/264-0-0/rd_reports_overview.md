---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce7d7bb3b5ca1ccfbfc49e13479b89a1496d94901dd27a78b5237e57be7af180
title: Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_reports_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_reports_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43ea93cb1e670bcc08f03f7a2e91f0125cdb6030f8ebd43f872bf74a8ec2017a
description: Reports give you access to your Salesforce data. You can examine your Salesforce data in almost infinite combinations, display it in easy-to-understand formats, and share the resulting insights with others. Before building, reading, and sharing reports, review these reporting basics.
products:
  - Cross Cloud
release: "264"
---
# Reports

Reports give you access to your Salesforce data. You can examine your Salesforce data in almost infinite combinations, display it in easy-to-understand formats, and share the resulting insights with others. Before building, reading, and sharing reports, review these reporting basics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

As you prepare to report on your Salesforce data, keep these tips in mind:

- Well-designed reports run faster.
- Before building your report, consider writing down each of the questions your report must answer. This way, your report is sure to return all the data you need.
- Reports are shared via folders. Whomever has permission to the folder your report is saved in also has access to your report. Ensure that you save your report in an appropriate folder.

Before building your first report, familiarize yourself with these features and concepts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:18.975332068311197%">
        <col style="width:81.0246679316888%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13710e104">Feature</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13710e107">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d13710e104 ">Report Builder</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13710e107 ">
            <p>The <dfn>report builder</dfn> is a visual, drag-and-drop tool which you use to
              create reports and edit existing ones. The report builder is where you choose a report
              type, report format, and the fields that make up your report. </p>
            <p>You can launch the
              report builder from the Analytics tab or the Reports tab.</p>
            <ul>
              <li>To start a new report, click <span class="menucascade"><strong class="uicontrol">Create</strong> | <strong class="uicontrol">Report</strong></span> on the Analytics tab or <strong class="uicontrol">New Report</strong> on the
                Reports tab.</li>

              <li>To edit a report, find the report on the Analytics tab or Reports tab and select <span class="menucascade"><strong class="uicontrol"><a name="rd_reports_overview__image_ecc_4pm_f3b1"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="rd_reports_overview__image_ecc_4pm_f3b1" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/report_builder_group_menu_arrow.png" alt="the row-level actions menu"></span></strong> | <strong class="uicontrol">Edit</strong></span>.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d13710e104 ">Fields</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13710e107 ">
            <p>One or more <dfn>fields</dfn> describe each report result. If you imagine that
              your report as a table of information, then each row is a result and each column is a
              field. </p>
            <p>For example, a human resources manager creates a report about employees.
              Each result is an employee, and each field is a different piece of information about
              the employee: first name, last name, job title, start date, and so forth.</p>
            <p style="margin-bottom:0;">When you create or edit a report, you choose which fields you want to include in
              your report. To ensure your reports run quickly, it's a good idea to include only
              the fields that you need.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d13710e104 ">Filters</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13710e107 ">
            <p>Limit the data that your report returns by using <dfn>filters</dfn>. Filters
              are useful for many reasons, such as focusing your report on specific data, or
              ensuring that your report runs quickly. </p>
            <p>For example, say your report returns all
              the Cases in your company, but you only want to see Cases which are open and
              assigned to you. Filter the report on the <samp class="parmname">Owner</samp> field and
              <samp class="parmname">Status</samp> field.
            </p>
            <p style="margin-bottom:0;">Add filters in the Report Builder. In Lightning Experience, you can add, edit, or
              remove filters while reading a report, too.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d13710e104 ">Report Types</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13710e107 ">
            <p>The <dfn>report type</dfn> governs which fields are available in your report.
              For example, File and Content reports have fields like <samp class="parmname">File ID</samp>,
              <samp class="parmname">File Name</samp>, and <samp class="parmname">Total Downloads</samp>. Accounts
              reports have fields like <samp class="parmname">Account ID</samp>, <samp class="parmname">Account
                Name</samp>, and <samp class="parmname">Phone</samp>.
            </p>
            <p style="margin-bottom:0;">The first thing you do when
              creating a report is choose a report type.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d13710e104 ">Report Format</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13710e107 ">The <dfn>report format</dfn> specifies how your report results are laid out.
            Available formats are tabular (no grouping), summary (grouped by rows), matrix
            (grouped by rows and columns), or joined (with report blocks that provide different
            views of your data). In the Salesforce Classic report builder, you must choose a
            report format before grouping data. In the Lightning report builder, the report format
            automatically updates as you group report data.</td>

        </tr>
      </tbody>
    </table>

- **[Build a Report](https://help.salesforce.com/s/articleView?id=analytics.rd_reports_build.htm&release=264.0.0&type=5)**  
    When you have questions about your Salesforce data, like “How much revenue did we earn in the South East last quarter?”, “Which lead source is generating the most closed opportunities?”, or “What is the average age of all open cases?”, build a report to get the answers.
- **[Customize Report Views in the Run Page](https://help.salesforce.com/s/articleView?id=analytics.lightning_report_builder_run_page.htm&release=264.0.0&type=5)**  
    Use the power of Lightning Experience when you review and analyze your report records in the run page.
- **[Updating Multiple Report Fields Inline](https://help.salesforce.com/s/articleView?id=analytics.reports_inline_editing.htm&release=264.0.0&type=5)**  
    Keep records up to date by editing field values directly on tabular, summary, and matrix reports.
- **[Preview a Record from a Report (Beta)](https://help.salesforce.com/s/articleView?id=analytics.reports_record_preview_use.htm&release=264.0.0&type=5)**  
    Review and work with records directly from a report instead of opening each record on a separate page. Turn on preview mode to open records in a side panel while keeping the report visible. Record preview is available only in the report view mode.
- **[Filter Report Data](https://help.salesforce.com/s/articleView?id=analytics.reports_builder_filtering_overview.htm&release=264.0.0&type=5)**  
    What if your report gives you more data than you need? Use filters to pare down your report until it only shows the data that you want.
- **[Schedule and Subscribe to Reports](https://help.salesforce.com/s/articleView?id=analytics.reports_subscribe_overview.htm&release=264.0.0&type=5)**  
    Receive notifications that keep you informed about metrics you care most about without having to manually run reports. In Salesforce Classic, you can specify criteria that trigger report notifications.
- **[Export and Connect Reports to Other Tools](https://help.salesforce.com/s/articleView?id=analytics.rd_reports_export_connect.htm&release=264.0.0&type=5)**  
    Export or connect a report to another tool, such as Quip, to work with report data outside of Salesforce.
- **[Drill Down into Your Reports to Learn Even More](https://help.salesforce.com/s/articleView?id=analytics.reports_drilldown.htm&release=264.0.0&type=5)**  
    Drill-down helps you take a closer look at records in a report. For example, as a sales manager, drill-down can help you track the progress of just a few of your reps or review the breakdown of current opportunities based on type.
- **[Organize Reports](https://help.salesforce.com/s/articleView?id=analytics.rd_reports_organize.htm&release=264.0.0&type=5)**  
    Keep your reports at your fingertips by sorting them into folders and deleting unused reports. If you have a lot of reports, you can use the search field to find the one you need.
- **[Analyze Reports with Einstein Discovery for Reports](https://help.salesforce.com/s/articleView?id=analytics.reports_intelligent_overview.htm&release=264.0.0&type=5)**  
    Einstein Discovery for Reports (previously known as Einstein Data Insights) scans your report data - quickly and thoroughly - using artificial intelligence and comprehensive statistical analysis. Einstein Discovery for Reports goes deep into the report data, explores underlying patterns, identifies insights, and surfaces those insights with charts and explanations that are easy to understand. Einstein Discovery for Reports works with Tabular and Summary reports.
- **[Troubleshoot Reports](https://help.salesforce.com/s/articleView?id=analytics.rd_reports_troubleshoot.htm&release=264.0.0&type=5)**  
    Use these tips to help solve problems that arise when you’re working with reports.
- **[Improve Report Performance](https://help.salesforce.com/s/articleView?id=analytics.improving_report_performance.htm&release=264.0.0&type=5)**  
    If your report is running slowly, it’s generally because it’s processing a lot of data, which can be reduced with filters and other methods. Review these best practices and recommendations to optimize your report and help it run faster.