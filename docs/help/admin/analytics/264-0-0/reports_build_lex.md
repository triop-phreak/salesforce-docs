---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03403eea47ff3728d6ca2f5672d16301a7d6e15cf53c05e988128c891de9962a
title: Build a Report in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_build_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_build_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b927977960b86e9b1f26c25f7f2279841a18f73ddb39a7ff30e5cecbef5ea0c
description: Lightning Report Builder is a powerful and intuitive tool for analyzing your Salesforce data. Group, filter, and summarize records to answer business questions like “How much revenue did we generate from new business in California last quarter?” For a visual overview of your data, add a report chart. Refresh the preview to see progress as you build. When finished, run your report to see the full results.
products:
  - Cross Cloud
release: "264"
---
# Build a Report in Lightning Experience

Lightning Report Builder is a powerful and intuitive tool for analyzing your Salesforce data. Group, filter, and summarize records to answer business questions like “How much revenue did we generate from new business in California last quarter?” For a visual overview of your data, add a report chart. Refresh the preview to see progress as you build. When finished, run your report to see the full results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17085e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17085e65 ">To create, edit, and delete reports in private folders:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17085e65 ">Create and Customize Reports</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17085e65 ">To create, edit, and delete reports in public and private folders:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17085e65 ">Report Builder OR Report Builder (Lightning Experience)</td>
          </tr>
        </tbody>
      </table>

These instructions are for building reports in the Lightning Report Builder. To learn how to build a report using the Classic Report Builder, see [Build a Report in Salesforce Classic](https://help.salesforce.com/s/articleView?id=analytics.reports_builder_editing.htm&release=264.0.0&type=5 "Report Builder is a drag-and-drop tool for accessing your data quickly and comprehensively. Use it to set up new reports and edit existing ones.") in Salesforce Help.

![Video icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_helpicon_video.png) Watch a video: [![Watch video demo icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/play_btn.png)Build a Report (Lightning Experience)](https://salesforce.vidyard.com/watch/qGpi4cPjtUWQ7XV1jT6xnM)

1. On the Analytics tab, select **Create** | **Report**, or on the Reports tab, click **New Report**.
2. Choose a report type, and click **Start Report**.
    
    In the Create New Report window, you can select a category from the left panel and search for report types by name. You can also filter by objects or fields. Fields included via lookup or part of composite fields (such as geolocation or address) aren’t available as filter options. When using keyboard input, move focus to the selected filter option and use backspace or delete to remove the option. To display details about a report type, click it in the search results or in the Recently Used list. The Details panel lists reports created by you and others in your org that are based on the report type and the objects and structure that the report type uses.
    
    To view the fields in the report type, click the **Fields** tab in the Details panel. The report type you choose determines which records are returned and which fields are available in your report.
3. The report opens in edit mode, and shows a preview.
    
    In edit mode, add and remove fields to your report as columns, group by rows and columns, filter report data, or add a chart. Customize your report until it shows the data that you need.
4. To add a column to your report, choose a field in the Add column dropdown.
    
    To remove a column from your report, in the Columns list click **![the Remove icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_button_x.png)**.
    
    Removing a column from your report doesn’t delete the field. You can also add the column back later.
5. To summarize a column in your report:
    1. From the preview pane, find the column that you want to summarize, and select **![the column actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/dropdown.png)** | **Summarize**.
    2. Choose how you want to summarize the column.
6. To group records in your report, choose a field in the Add group dropdown. You can group up to two rows and two columns.
    
    After adding a group, you can show or hide detail rows, subtotals, and a grand total by clicking the switches at the bottom of the preview pane.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
    
    Note For a report that is grouped by rows and columns (matrix report), the preview sometimes shows different results than the actual report.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
    
    Note If your locale is set to Japanese, Hiragana and Katakana characters are treated as equivalent when grouping records. For example, そら (Hiragana) and ソラ (Katakana) appear in the same group. This behavior is by design, and kana-sensitive grouping isn't supported.
    
    After grouping records by a date field, you can also customize date granularity. First select the date field that you want to group your report by. Then, for Group Date By, apply a calendar or fiscal period.
    
    To ungroup records in your report, find the group you’d like to ungroup and then click **![the Remove icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_button_x.png)**. To ungroup all groups in your report, from the Groups list, click **![the remove all groups icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_button_remove.png)**.
    
    Removing a group also removes the column from your report. If you still want to show the column, add it back.
7. To filter records from your report, click **![the Filters icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icon_filter.png)**.
    
    Depending on which report type you chose, your report has a few standard filters that are applied by default. Most templates include a Show Me filter and a Date filter. The Show Me filter scopes report results around common groups, like “my opportunities” or “all opportunities.” The Date filter scopes results around a date field, like “created date” or “closed date.”
    
    - To add a field filter, choose a field from the Add filter dropdown.
    - To edit a filter, including standard filters, click the filter.
    - To remove a filter, click the **![the Remove icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_button_x.png)** on the filter.
    
    For more information about filtering reports, see [Filter Report Data](https://help.salesforce.com/s/articleView?id=analytics.reports_builder_filtering_overview.htm&type=5&language=en_US) in Salesforce Help.
8. To add a chart, first add at least one group, and click **Add Chart**.
    
    - To customize the chart, click **![the gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_settings_gear.png)**. Change the chart type, color palette, and more.
    - To show or hide the chart, click **![the toggle icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_chart_toggle.png)**.
    - To remove the chart, select **![the gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_settings_gear.png)** | **Remove Chart**.
9. Click **Save**. If this report is new, give it a name and, optionally, a description. With access and sharing in mind, save the report in an appropriate folder.
10. To view the report results, click **Run**.

As you get ready to build reports with Lightning Report Builder, take note of how it differs from the Salesforce Classic Report Builder. Remember, with the appropriate user permissions, both builders are available in Lightning Experience.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Differences Between Lightning and Classic Report Builders">
        <caption>Differences Between Lightning and Classic Report Builders</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17085e280">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17085e282">Difference</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d17085e280 ">Report Formats</td>
            <td data-label="Difference" class="slds-cell-wrap" style="vertical-align:top;" headers="d17085e282 ">
              <p>In the Salesforce Classic Report Builder, you must choose a report format before
                grouping data.</p>
              <p style="margin-bottom:0;">In Lightning Report Builder, the report format automatically updates as you
                group report data. It isn’t necessary to select a report format.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d17085e280 ">Charts</td>
            <td data-label="Difference" class="slds-cell-wrap" style="vertical-align:top;" headers="d17085e282 ">Lightning Report Builder features the same charts as the report view in Lightning
              Experience.</td>
          </tr>
        </tbody>
      </table>