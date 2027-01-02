---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 592af4a20688ae06b52b4b36ebf11e0e69f852ba3d39386ff86a48548f85bec0
title: List Asynchronous Runs of a Report
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/analytics/apex-analytics-list-async-runs.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-analytics-list-async-runs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20357bd5178346c98966906a6986402ed6800eabdda681ca3fb1302379428378
products:
  - Salesforce Platform
---

# List Asynchronous Runs of a Report

You can retrieve up to 2,000 instances of a report that you ran asynchronously.

The instance list is sorted by the date and time when the report was run. Report results are stored for a rolling 24-hour period. During this time, based on your user access level, you can access results for each instance of the report that was run.

## Example

You can get the instance list by calling the `ReportManager.getReportInstances` method. For example:



```apex
// Get the report ID
List <Report> reportList = [SELECT Id,DeveloperName FROM Report WHERE
    DeveloperName = 'Closed_Sales_This_Quarter' WITH USER_MODE];
String reportId = (String)reportList.get(0).get('Id');

// Run a report asynchronously
Reports.ReportInstance instance = Reports.ReportManager.runAsyncReport(reportId, true);
System.debug('List of asynchronous runs: ' +
    Reports.ReportManager.getReportInstances(reportId));
```
