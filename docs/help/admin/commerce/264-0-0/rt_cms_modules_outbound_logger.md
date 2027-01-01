---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74d3f263481d77c459d1f7c65d25900af7d1e8bfbd79bece8e110e5f85a251dc
title: View External Order Logs with Outbound Logger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_outbound_logger.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_outbound_logger.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3521034e2d5b30570301ab214a5ad21e6b9aede9b81ad42dd2cc9e6bcb889b2e
description: View all logs in Point of Sale CMS related to an order's correlation ID to debug errors when posting an order to an external platform.
products:
  - Commerce
release: "264"
---
# View External Order Logs with Outbound Logger

View all logs in Point of Sale CMS related to an order's correlation ID to debug errors when posting an order to an external platform.

Prerequisites:

- Modern POS App build: 8.4.1 or later
- Platform Support: iPhone & iPad
- Offline Support: No

If an order is created correctly in Point of Sale CMS, posting this order to an external platform (NetSuite, Salesforce) can fail. Acquiring the appropriate information for debugging can be a time-consuming process. To solve this issue, the newest feature, Outbound Logger, allows users to see all logs related to a correlation ID of the order.

1. In CMS, go to **Orders > Successful Orders**.
2. Configure the search filter and select **SEARCH**.
3. Under **External Logs**, select **View External Logs**. This window shows each log's correlation ID and log entry type. From there, you can view each logged API call.
4. Select **View Log** to view the raw data in an XML format.
5. Select **Back**, then, you can view error details by selecting the red exclamation mark. The error messages for this logged API Call can be copied and used for debugging.

Refer to the table for a description of the common attributes seen in the generated reports.

 
| Field | Description |
| --- | --- |
| Start Date | All entries after this date. |
| End Date | All entries before this date. |
| Log Entry Type | The type of API Log the user wishes to query for. |
| Status | The status of an API Log (for example Success, Failure, and so on). |
| Correlation ID | The ID of the API Log. |
| Action | The API method (Add, Update, and so on). |
| Event Time | The timestamp of the API Log. |
| Duration | The duration of the API call. |