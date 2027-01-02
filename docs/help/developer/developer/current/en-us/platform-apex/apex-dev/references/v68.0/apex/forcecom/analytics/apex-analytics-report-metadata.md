---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 556bac21c74f0288ab6c2cd4a11694a84ef224ff17348670a5c19d77cf20810b
title: Get Report Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/analytics/apex-analytics-report-metadata.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-analytics-report-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e70c93c720d0cc2daddd998c62ec4a58613f7525bda003ae05853871c69cbd6f
products:
  - Salesforce Platform
---

# Get Report Metadata

You can retrieve report metadata to get information about a report and its report type.

Metadata includes information about fields that are used in the report for filters, groupings, detailed data, and summaries. You can use the metadata to do several things:

- Find out what fields and values you can filter on in the report type.
- Build custom chart visualizations by using the metadata information on fields, groupings, detailed data, and summaries.
- Change filters in the report metadata when you run a report.

Use the `ReportResults.getReportMetadata` method to retrieve report metadata. You can then use the “get” methods on the `ReportMetadata` class to access metadata values.

## Example

The following example retrieves metadata for a report.



```apex
// Get the report ID
List <Report> reportList = [SELECT Id,DeveloperName FROM Report WHERE
    DeveloperName = 'Closed_Sales_This_Quarter' WITH USER_MODE];
String reportId = (String)reportList.get(0).get('Id');

// Run a report
Reports.ReportResults results = Reports.ReportManager.runReport(reportId);

// Get the report metadata
Reports.ReportMetadata rm = results.getReportMetadata();
System.debug('Name: ' + rm.getName());
System.debug('ID: ' + rm.getId());
System.debug('Currency code: ' + rm.getCurrencyCode());
System.debug('Developer name: ' + rm.getDeveloperName());

// Get grouping info for first grouping
Reports.GroupingInfo gInfo = rm.getGroupingsDown()[0];
System.debug('Grouping name: ' + gInfo.getName());
System.debug('Grouping sort order: ' + gInfo.getSortOrder());
System.debug('Grouping date granularity: ' + gInfo.getDateGranularity());

// Get aggregates
System.debug('First aggregate: ' + rm.getAggregates()[0]);
System.debug('Second aggregate: ' + rm.getAggregates()[1]);

// Get detail columns
System.debug('Detail columns: ' + rm.getDetailColumns());

// Get report format
System.debug('Report format: ' + rm.getReportFormat());

```
