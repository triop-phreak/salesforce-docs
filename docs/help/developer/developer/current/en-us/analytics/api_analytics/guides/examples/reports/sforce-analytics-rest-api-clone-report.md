---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4dae1a241756aa25c68d3f9a0f19e5ee4f84de1fa29c610481278da230f4fa08
title: Clone Reports
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/examples/reports/sforce-analytics-rest-api-clone-report.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/sforce-analytics-rest-api-clone-report.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90a0affbcee16bd0057c62339a69a3c56835dd0844b2d1a057fb27979922b3b9
products:
  - CRM Analytics
---

# Clone Reports

Creates a copy of a custom, standard, or public report by sending a POST request to the Report List resource.

## Example

You want to clone report 00OD0000001cxIE and name the cloned report as "myNewReport."

This POST request `/services/data/v34.0/analytics/reports?cloneId=00OD0000001cxIE` to the Report List resource clones the report.

```nolang
{ "reportMetadata" :
   {"name":"myNewReport"}
}
```

The response to the POST request returns the following details about the cloned report.

```nolang
{ 
   "reportExtendedMetadata" : { 
      ... 
   },
   "reportMetadata" : { 
      "aggregates" : [ "RowCount" ], 
      "chart" : null,
      "currency" : null,
      "description" : null,
      "detailColumns" : [ 
         "USERS.NAME", 
         "ACCOUNT.NAME", 
         "TYPE", 
         "DUE_DATE",
         "LAST_UPDATE", 
         "ADDRESS1_STATE" ], 
      "developerName" : "myreport2", 
      "division" : null,
      "folderId" : "005D0000001UlszIAC", 
      "groupingsAcross" : [ ], 
      "groupingsDown" : [ ],
      "hasDetailRows" : true, 
      "hasRecordCount" : true, 
      "historicalSnapshotDates" : [ ], 
      "id" : "00OD0000001jabSMAQ", 
      "name" : "myNewReport", 
      "reportBooleanFilter" : null, 
      "reportFilters" : [ ], 
      "reportFormat" : "TABULAR", 
      "reportType" : { 
         "label" : "Accounts", 
         "type" : "AccountList" }, 
      "scope" : "user", 
      "showGrandTotal" : true,     
      "showSubtotals" : true,
      "sortBy" : [ ],
      "standardDateFilter" : { 
         "column" : "CREATED_DATE", 
         "durationValue" : "CUSTOM",
         "endDate" : null, 
         "startDate" : null }, 
      "standardFilters" : null }, 
   "reportTypeMetadata" : {
      ... 
   }
}
```

