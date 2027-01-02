---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e8e4ddd1438e17008ff1753f2f16472898b351bf2c19dba8b5776f42fb0565c
title: Delete Reports
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/examples/reports/sforce-analytics-rest-api-delete-report.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/sforce-analytics-rest-api-delete-report.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea9293878e8a2941508386191e18ad66b8840465c4a7e816f006961f06b26f3d
products:
  - CRM Analytics
---

# Delete Reports

Delete a report by sending a DELETE request to the Report resource. Deleted reports are moved to the Recycle Bin.

**note:** Deleting a report also cancels any running async report jobs and deletes all scheduled notifications.

## Example

This DELETE request `/services/data/v34.0/analytics/reports/00OD0000001cxIE` to the Report resource deletes the report and returns a 204 HTTP response code with no content in the response body.

