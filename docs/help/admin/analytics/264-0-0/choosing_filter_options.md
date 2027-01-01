---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5c97ff087177da774c9e8ddb1e06aa30ced9a2fe62e58db8898958224207f54
title: Filters Type Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/choosing_filter_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.choosing_filter_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a75077663167f681f3f75585f4f7063b4b0bba41120a0e23bc0dcd2b43cfac9
description: "Several different types of filters help you scope your report data: standard filters, field filters, cross filters, and row limit filters. Each filter type filters your report in different ways. This list of filter types helps you choose the right filter types for your report."
products:
  - Cross Cloud
release: "264"
---
# Filters Type Reference

Several different types of filters help you scope your report data: standard filters, field filters, cross filters, and row limit filters. Each filter type filters your report in different ways. This list of filter types helps you choose the right filter types for your report.

 
| Filter Type | Description |
| --- | --- |
| **Standard Filter** | Standard filters are applied by default to most objects. Different objects have different standard filters, but most objects include the standard filters Show Me and Date Field. Show Me filters the object around common groupings (like “My accounts” or “All accounts”). Date Field filters by a field (such as Created Date or Last Activity) and a date range (such as “All Time” or “Last Month”). |
| **Field Filter** | Field filters are available for reports, list views, workflow rules, and other areas of the application. For each filter, set the field, operator, and value. For all report types except joined reports, you can add a report filter by dragging a field from the Fields pane to the Filters pane. |
| **Filter Logic** | Add Boolean conditions to control how field filters are evaluated. Add at least 1 field filter before applying filter logic. |
| **Cross Filter** | Filter a report by the child object using WITH or WITHOUT conditions. Add subfilters to further filter by fields on the child object. For example, if you have a cross filter of Accounts with Opportunities, click **Add Opportunity Filter** and create the Opportunity Name equals ACME subfilter to only include those opportunities. |
| **Row Limit** | For tabular reports, select the maximum number of rows to display, then choose a field to sort by and the sort order. You can use a tabular report as the source report for a dashboard table or chart widget, if you limit the number of rows it returns. |

To add a report with a row limit filter, specify a "name" and "value" in Dashboard Settings in the Report Builder.

- **[Example: Using Row Limits in Report Filters](https://help.salesforce.com/s/articleView?id=analytics.reports_row_limit_example.htm&release=264.0.0&type=5)**  
    Here is where you can see a sample of a report filter using a field filter, filter logic, and a row limit.