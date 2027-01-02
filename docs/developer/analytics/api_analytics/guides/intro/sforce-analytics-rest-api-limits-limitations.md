---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3797dbfda2df784e80fe63ec7ee2d1123d090763c785f6274193c9d7b01f12a0
title: Requirements and Limitations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/intro/sforce-analytics-rest-api-limits-limitations.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/sforce-analytics-rest-api-limits-limitations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3719e4c9aee2aa1d7c2c743b28b15be816e0b94d1d460deae77f045931789d08
products:
  - CRM Analytics
---

# Requirements and Limitations

The Reports and Dashboards REST API is available for any organization that has API enabled. You must establish an authenticated session using OAuth in order to access the Reports and Dashboards REST API. When working with this API, consider these restrictions in addition to general API limits.

To use the Analytics Download API, your org must have a CRM Analytics license. In addition, your org needs both Slack for Salesforce and CRM Analytics for Slack enabled. For more information, see [Enable Salesforce for Slack Integrations](https://help.salesforce.com/s/articleView?id=slack.slack_apps_enable.htm&type=5).

**note:** Responses and requests are in JSON. While using the Reports and Dashboards REST API with a POST request body, you must use content-type: application/json. If you don’t use this content type, then you could get unexpected results.

## Reports Limits

-   Cross filters, standard report filters, and filtering by row limit are unavailable when filtering data.
-   Historical tracking reports are only supported for matrix reports.
-   Subscriptions aren't supported for historical tracking reports.
-   The API can process only reports that contain up to 100 fields selected as columns.
-   A list of up to 200 recently viewed reports can be returned.
-   Your org can request up to 500 synchronous report runs per hour.
-   The API supports up to 20 synchronous report run requests at a time.
-   A list of up to 2,000 instances of a report that was run asynchronously can be returned.
-   The API supports up to 200 requests at a time to get results of asynchronous report runs.
-   Your organization can request up to 1,200 asynchronous requests per hour.
-   Asynchronous report run results are available within a 24-hour rolling period.
-   The API returns up to the first 2,000 report rows. You can narrow results using filters.
-   You can add up to 20 custom field filters when you run a report.
-   If a report is run on a standard or custom object as an automated process user from an Apex test class, only the required custom fields are returned. Non-required custom fields aren’t shown in the results.
-   
    -   Your org can request up to 200 dashboard refreshes per hour.
    -   Your org can request results for up to 5,000 dashboards per hour.

## Dashboards Limits

-   Your org can request up to 200 dashboard refreshes per hour.
-   Your org can request results for up to 5,000 dashboards per hour.

## Analytics Notification Limits

-   Each user can subscribe to up to 5 reports.
-   Each user can create up to 5 Analytics notifications.

All limits that apply to reports created in the report builder also apply to the API, as do limits for dashboards created in the dashboard builder. For more information, see “Salesforce Reports and Dashboards Limits” in Salesforce Help.

## Analytics Download Limits

-   Each user can make 3 concurrent requests to download Analytics assets.

