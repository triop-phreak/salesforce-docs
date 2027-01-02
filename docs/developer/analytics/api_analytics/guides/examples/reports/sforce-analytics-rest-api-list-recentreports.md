---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e057baa6337bfb7b49a2e47ed9871853dba07b1aa79ff0aeb8d0b803637071c2
title: List Recently Viewed Reports
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/examples/reports/sforce-analytics-rest-api-list-recentreports.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/sforce-analytics-rest-api-list-recentreports.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05cc41e122bf36b5f1f280827e9c0415cb7fc293eefe08a42d80f0f9cc453c2e
products:
  - CRM Analytics
---

# List Recently Viewed Reports

Get up to 200 of the reports you most recently viewed in Salesforce by sending a GET request to the Report List resource.

Each report listing in the response has resource URLs to get metadata and run a report asynchronously or synchronously.

For a more extensive reports list, query the Report object using a SOQL query in a Salesforce API such as SOAP API or REST API. This SOQL query, for example, returns all reports that are in matrix format: `SELECT Description,Format,LastRunDate FROM Report WHERE Format = 'MATRIX' ORDER BY Id ASC NULLS FIRST`

## Example

This GET request `/services/data/v35.0/analytics/reports` to the Report List resource returns a list of 5 recently viewed reports.

```nolang
[ 
  {
    "describeUrl" : "/services/data/v35.0/analytics/reports/00OR0000000K2OmMAK/describe",   
    "id" : "00OR0000000K2OmMAK",   
    "instancesUrl" : "/services/data/v35.0/analytics/reports/00OR0000000K2OmMAK/instances",   
    "name" : "Pipeline By Industry",   
    "url" : "/services/data/v35.0/analytics/reports/00OR0000000K2OmMAK" }, 
  {   
    "describeUrl" : "/services/data/v35.0/analytics/reports/00OR0000000OFXeMAO/describe",   
    "id" : "00OR0000000OFXeMAO",   
    "instancesUrl" : "/services/data/v35.0/analytics/reports/00OR0000000OFXeMAO/instances",   
    "name" : "My Open Pipeline",   
    "url" : "/services/data/v35.0/analytics/reports/00OR0000000OFXeMAO" },
  {   
    "describeUrl" : "/services/data/v35.0/analytics/reports/00OR0000000K2UeMAK/describe",
    "id" : "00OR0000000K2UeMAK",   
    "instancesUrl" : "/services/data/v35.0/analytics/reports/00OR0000000K2UeMAK/instances",   
    "name" : "Deals Closing This Quarter",   
    "url" : "/services/data/v35.0/analytics/reports/00OR0000000K2UeMAK" }, 
  {   
    "describeUrl" : "/services/data/v35.0/analytics/reports/00OR0000000OFHoMAO/describe",   
    "id" : "00OR0000000OFHoMAO",   
    "instancesUrl" : "/services/data/v35.0/analytics/reports/00OR0000000OFHoMAO/instances",   
    "name" : "Sample Report: # of Opportunities",   
    "url" : "/services/data/v35.0/analytics/reports/00OR0000000OFHoMAO" }, 
  {   
    "describeUrl" : "/services/data/v35.0/analytics/reports/00OR0000000JdVOMA0/describe",   
    "id" : "00OR0000000JdVOMA0",   
    "instancesUrl" : "/services/data/v35.0/analytics/reports/00OR0000000JdVOMA0/instances",   
    "name" : "My Leads rpt",   
    "url" : "/services/data/v35.0/analytics/reports/00OR0000000JdVOMA0" }
]
```

**See Also**  


-   [Report List](https://developer.salesforce.com/docs/analytics/reference/reports/sforce-analytics-rest-api-recentreportslist.md)

