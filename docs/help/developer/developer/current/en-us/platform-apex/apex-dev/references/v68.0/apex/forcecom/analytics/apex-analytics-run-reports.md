---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f71bb48fec2696a264c924d7bdc2e179a53e173b6d1b1fbd6f5961f1ad96027
title: Run Reports
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/analytics/apex-analytics-run-reports.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-analytics-run-reports.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea84233bf0a73a03ce50fbf2b91e4cf3bdb2dfbfaf7c50100b0ee6afba7e2976
products:
  - Salesforce Platform
---

# Run Reports

You can run a report synchronously or asynchronously through the Salesforce Reports and Dashboards API via Apex.

Reports can be run with or without details and can be filtered by setting report metadata. When you run a report, the API returns data for the same number of records that are available when the report is run in the Salesforce user interface.

Run a report synchronously if you expect it to finish running quickly. Otherwise, we recommend that you run reports through the Salesforce API asynchronously for these reasons:

- Long-running reports have a lower risk of reaching the timeout limit when they are run asynchronously.

- The Salesforce Reports and Dashboards API via Apex can handle a higher number of asynchronous run requests at a time.

- Because the results of an asynchronously run report are stored for a 24-hour rolling period, they’re available for recurring access.

## Run a Report Synchronously

To run a report synchronously, use one of the `ReportManager.runReport()` methods. For example:



```apex
// Get the report ID
List <Report> reportList = [SELECT Id,DeveloperName FROM Report WHERE
    DeveloperName = 'Closed_Sales_This_Quarter' WITH USER_MODE];
String reportId = (String)reportList.get(0).get('Id');

// Run the report
Reports.ReportResults results = Reports.ReportManager.runReport(reportId, true);
System.debug('Synchronous results: ' + results);

```

## Run a Report Asynchronously

To run a report asynchronously, use one of the `ReportManager.runAsyncReport()` methods. For example:



```apex
// Get the report ID
List <Report> reportList = [SELECT Id,DeveloperName FROM Report WHERE
    DeveloperName = 'Closed_Sales_This_Quarter' WITH USER_MODE];
String reportId = (String)reportList.get(0).get('Id');

// Run the report
Reports.ReportInstance instance = Reports.ReportManager.runAsyncReport(reportId, true);
System.debug('Asynchronous instance: ' + instance);
```
