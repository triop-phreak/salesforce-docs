---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ba911e337602bc0e216552d47dcbaa915b9be4e86a27cfa7bfa52e5dbcbc469
title: Configure Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/scale_center_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.scale_center_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a22d71b8c295220eed3deb9307e38ef27aab39c83f226ce5f579e8085afc55a
description: Configure Scale Center alerts to monitor critical org metrics and receive notifications when thresholds are breached.
products:
  - Cross Cloud
release: "264"
---
# Configure Alerts

Configure Scale Center alerts to monitor critical org metrics and receive notifications when thresholds are breached.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-scalability-264-0-0-production-enus/7543b2bc-1753-49b0-8996-dad7a2fdf4ee/images/icon_important.png)

Important Only system administrators can access the Alerts page and configure alert settings.

**Considerations**

- This feature is only available for non-Signature customers. Signature customers will continue to receive the full experience and support of [Proactive Monitoring (ProM)](https://help.salesforce.com/s/articleView?id=000382042&type=1&language=en_US) through Signature Success Plan.
- Enter one email address to receive notifications. To notify multiple recipients, use a group email address.
- When an alert reaches its threshold, Scale Center emails recipients with a direct link to run a detailed analysis. The investigation type and time window are prepopulated based on the alert.
- To view alert change history, click **See Change History** from the alerts settings page.

To configure your alerts:

1. From Setup, in the Quick Find box, enter Scale Center, then click **Alerts**.
2. Click **Set Up Alerts**.
3. Select the alerts you want to monitor.
4. In the **Recipient Email Address** field, enter an email address.
5. Click **Save**.
    
    Your alerts are saved. They can take a few minutes to become active.

![Alert Types](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-scalability-264-0-0-production-enus/7543b2bc-1753-49b0-8996-dad7a2fdf4ee/images/icon_example.png)

Alert Types

 
| Alert Type | Description |
| --- | --- |
| Row Lock Timeout Errors | Multiple processes attempt to simultaneously update the same record, exceeding the timeout limit. Common causes include parent-child data skew, failing API or Apex triggers, and concurrent Email-to-Case updates. |
| Asynchronous Apex Executions Limit | Background tasks queued for processing reach their limit. Common causes include inefficient Apex or poor API call setup. Unlike synchronous code, these tasks run when resources become available rather than executing immediately. |
| Database CPU Consumption Throttles | Database requests execute slower than the threshold, excluding time spent on code compilation or external callouts. |