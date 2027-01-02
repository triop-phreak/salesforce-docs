---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: efb3e79a1f8d36a7c0e305b152144e55ff96b5406810649f87499f28c832eb86
title: Reducing Upload Times
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/pro/desktop/perf_reduce_upload_times.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-us/perf_reduce_upload_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96f8e6b7d8096cec717646ad1d1b0a853093c777e18e50ff7baf00df90a5a60a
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

[Extract Your Data](https://help.tableau.com/v0.0/pro/desktop/en-us/extracting_data.htm)

[Publish a Data Source](https://help.tableau.com/v0.0/pro/desktop/en-us/publish_datasources.htm)