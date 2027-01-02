---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2028e759d9ee9167b84dabae1d6ce01b2afe5fa20e800c2f7489f5983cac1813
title: Clone a Dashboard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/examples/dashboards/sforce-analytics-rest-api-clone-dashboard.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/sforce-analytics-rest-api-clone-dashboard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9ed9f83d875be03be85fad770a95829be90a9ad9620b6267e3f0737953b7d2f
products:
  - CRM Analytics
---

# Clone a Dashboard

Creates a copy of a dashboard by sending a POST request to the Dashboard List resource.

## Example

You want to clone dashboard 01ZR00000008gkvMAA and save it in a new folder with ID 00lR0000000DnRZIA0.

This POST request `/services/data/v35.0/analytics/dashboards/?cloneId=01ZR00000008gkvMAA` to the Dashboard List resource clones the dashboard.

```nolang
{"folderId":"00lR0000000DnRZIA0"}
```

The response to the POST request returns the following details about the cloned dashboard.

```nolang
{ "attributes" : 
  {  "dashboardId" : "01ZR00000004SZZMA2",     
     "dashboardName" : "Sales Manager Dashboard",     
     "statusUrl" : "/services/data/v35.0/analytics/dashboards/01ZR00000004SZZMA2/status",     
     "type" : "Dashboard" },   
...
  "folderId" : "00lR0000000DnRZIA0",   
  "id" : "01ZR00000004SZZMA2",   
  "layout" : { 
    "columns" : [ 
      { "components" : [ 0, 1, 2, 3 ] }, 
      { "components" : [ 4, 5, 6 ] }, 
      { "components" : [ 7 ] } ],     
    "gridLayout" : false },   
  "name" : "Sales Manager Dashboard",   
  "runningUser" : { "displayName" : "Fred Wiliamson", "id" : "005R0000000Hv5rIAC" } 
}

```

