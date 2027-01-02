---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b6f74be12a6f99ce3897d7029300707d4ce9b727cfc5c34a4fb9b6ec97335d5
title: Reducing Upload Times
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/perf_reduce_upload_times.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/perf_reduce_upload_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 182658d5364602aa5534cd89448b7c4c197b2d0a8ad10cbd54edf72e6feac063
description: Reduce upload times when publishing workbooks to Tableau Server.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Reduce Upload Times to Tableau Server

You’ve created your workbook and analyzed its performance recording to make sure that it’s been optimized for speed. Now you’re ready to publish the workbook to Tableau Server. It isn't always possible to reduce upload times to Tableau Server, but here are some considerations to keep in mind.

### Avoid publishing packaged workbooks

It is a best practice to publish workbooks (.twb files) and data sources separately, rather than publishing them together as packaged workbook (.twbx files). This may not make your initial uploads of workbooks and data sources any faster than publishing them together, but it makes republishing workbooks faster (if you don't have to also republish data sources), and it makes data sources available online for new workbooks. For data sources that are extracts, it also allows you to schedule automated refreshes.

### Make extracts smaller

For Tableau extracts, you can help speed uploads by making your extract smaller. As you create extracts, consider:

- Removing unused fields from extracts.
- Making extracts smaller with sampling and filtering.
- Aggregating data for visible dimensions.

### See also

[Extract Your Data](https://help.tableau.com/current/pro/desktop/en-us/extracting_data.htm)

[Publish a Data Source](https://help.tableau.com/current/pro/desktop/en-us/publish_datasources.htm)