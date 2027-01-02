---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8142b4c45c7ab371125a3d96368c3416683c7c83948e911676c9aefa8e8f54ba
title: Delete an Analytics Notification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/examples/notifications/analytics-api-notification-example-delete-notifications.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-notification-example-delete-notifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45d012960279bbc44f2cdc7d74beb69d34507b3aa3d84138f829939b35698fa6
products:
  - CRM Analytics
---

# Delete an Analytics Notification

Delete an Analytics Notification using a DELETE request. Once deleted, the analytics notification can't be recovered.

Use a DELETE request on the [Analytics Notification](https://developer.salesforce.com/docs/analytics/reference/notifications/analytics-api-notifications-reference-notification.md) resource to delete an analytics notification.

## Example Usage

`/services/data/v38.0/analytics/notifications/analytics notification ID`

The analytic notification deletes and returns a 204 HTTP response code with no content in the response body.
