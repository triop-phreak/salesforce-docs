---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66eb55813f72754c1d898c78493edff91e1502b6551fbc5a01e9d8af3ba8a03c
title: Get List of Recently Used Dashboards
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/examples/dashboards/analytics-api-dashboard-get-list.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-get-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb51799794e479f927bb69783713a874aaa1305e5c8936e37bc99a1adec1720f
products:
  - CRM Analytics
---

# Get List of Recently Used Dashboards

You can get a list of recently used dashboards by using the Dashboard resource.

Use a GET request on the [Dashboard List](https://developer.salesforce.com/docs/analytics/reference/dashboard/analytics-api-dashboard-list-resource.md) resource to retrieve a list of recently used dashboards. The list is sorted by the date when the dashboard was last refreshed.

## Example Usage

```nolang
/services/data/v35.0/analytics/dashboards
```

## Example Response Body

In this case, the Dashboard resource returns information for two dashboards. Each URL handle stores the status or results for the dashboard.

```nolang
[ {
  "id" : "01ZD00000007QeuMAE",
  "name" : "Adoption Dashboard",
  "statusUrl" : "/services/data/v35.0/analytics/dashboards/01ZD00000007QeuMAE/status",
  "url" : "/services/data/v35.0/analytics/dashboards/01ZD00000007QeuMAE"
}, {
  "id" : "01ZD00000007QevMAE",
  "name" : "Global Sales Dashboard",
  "statusUrl" : "/services/data/v35.0/analytics/dashboards/01ZD00000007QevMAE/status",
  "url" : "/services/data/v35.0/analytics/dashboards/01ZD00000007QevMAE"
} ]
```

**See Also**  


-   [Dashboard List](https://developer.salesforce.com/docs/analytics/reference/dashboard/analytics-api-dashboard-list-resource.md)

