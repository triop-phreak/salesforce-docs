---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3a1414575bb79b0056e5bff52f21caa9eec135a896ce23480969ab569a540fa
title: Keep Working While Your Report Preview Loads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_builder_asych.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_builder_asych.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1f0a8a21867ae452be008dfab62b2e97702a8046c574084403e5c7583cfa764
description: For most actions, you can continue working on your report while the preview loads. For example, when editing a report you can drag multiple fields into the report, then create a grouping while those columns load.
products:
  - Cross Cloud
release: "264"
---
# Keep Working While Your Report Preview Loads

For most actions, you can continue working on your report while the preview loads. For example, when editing a report you can drag multiple fields into the report, then create a grouping while those columns load.

The data you see in the Preview panel is real data, but it’s only a subset of the data in the report, designed to show you what the report will look like when you run it. Don’t worry if rows are missing or not sorted as expected in the Preview panel.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note For each external object in the report, your org calls out to the external system each time the preview loads. If the URL of a report callout approaches or exceeds 2 KB, your org splits the request into multiple HTTP calls, with each URL being less than 2 KB.

You can continue working in the report preview while the following actions occur:

- Add, remove, or reorder fields
- Add or remove summary fields
- Add, remove, or reorder groupings
- Remove formulas

If you remove a summary field or formula used in a chart, the chart reloads, but the report preview loads asynchronously. Asynchronous loading isn’t available for matrix and joined reports.

You can’t work in the report preview while the following actions occur:

- Add or edit formulas
- Remove a report's only grouping
- Remove a column used to [limit the row count](https://help.salesforce.com/s/articleView?id=analytics.reports_tabular_in_dashboards.htm&release=264.0.0&type=5 "You can use a tabular report as the source report for a dashboard table or chart widget if you limit the number of rows it returns.") for a tabular report
- Sort the report by group or column
- Update standard or custom filters
- Change report format
- Show or hide report details
- Add or remove a chart
- Add or remove conditional highlighting
- Change **Group Dates By**
- Change a converted currency field
- Save the report

#### See Also

- [Build a Report in Salesforce Classic](https://help.salesforce.com/s/articleView?id=analytics.reports_builder_editing.htm&release=264.0.0&type=5 "Report Builder is a drag-and-drop tool for accessing your data quickly and comprehensively. Use it to set up new reports and edit existing ones.")
- [Report Fields in Salesforce Classic](https://help.salesforce.com/s/articleView?id=analytics.reports_builder_fields.htm&release=264.0.0&type=5 "The Fields pane displays fields from the selected report type, organized by folder. It also lists custom summary formulas, which you can create, edit, and delete.")