---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acf09a5234d8e86d5afbeb1b63de1e07fddeebd2d223f2b6748bcb251822cf94
title: Delete a Dashboard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/examples/dashboards/analytics-api-dashboard-delete.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62c68184c3d139f8cc66a872ad2a1a7d474d959dbb4fad035ab439e82c36a9a1
products:
  - CRM Analytics
---

# Delete a Dashboard

Delete a dashboard by sending a DELETE request to the Dashboard Results resource. Deleted dashboards are moved to the Recycle Bin.

## Example

This DELETE request `/services/data/v34.0/analytics/dashboards/01ZD00000007S89MAE` to the Dashboard Results resource deletes the dashboard and returns a 204 HTTP response code with no content in the response body.

