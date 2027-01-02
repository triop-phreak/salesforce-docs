---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b7f121a4824243aeba6f091587195e3642488b859635eb87e4a6d0c7e2cdf4b
title: Reducing Upload Times
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/pro/desktop/perf_reduce_upload_times.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-gb/perf_reduce_upload_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58881e29f05386764f9671afd501a23f3727ccbf07dbc3ed0a8bb0d4bcb3a3aa
description: Reduce upload times when publishing workbooks to Tableau Server.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Reduce Upload Times to Tableau Server

You’ve created your workbook and analysed its performance recording to make sure that it’s been optimised for speed. Now you’re ready to publish the workbook to Tableau Server. It isn't always possible to reduce upload times to Tableau Server, but here are some considerations to keep in mind.

### Avoid publishing packaged workbooks

It is a best practice to publish workbooks (.twb files) and data sources separately, rather than publishing them together as packaged workbook (.twbx files). This may not make your initial uploads of workbooks and data sources any faster than publishing them together, but it makes republishing workbooks faster (if you don't have to also republish data sources), and it makes data sources available online for new workbooks. For data sources that are extracts, it also allows you to schedule automated refreshes.

### Make extracts smaller

For Tableau extracts, you can help speed uploads by making your extract smaller. As you create extracts, consider:

- Removing unused fields from extracts.
- Making extracts smaller with sampling and filtering.
- Aggregating data for visible dimensions.

### See also

[Extract Your Data](https://help.tableau.com/v0.0/pro/desktop/en-gb/extracting_data.htm)

[Publish a Data Source](https://help.tableau.com/v0.0/pro/desktop/en-gb/publish_datasources.htm)