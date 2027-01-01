---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd5098d64aeb19243d165e8e3eb74aca5b2f11c55b76aa76afe1b6bd54f7610b
title: Create a Push Notification Send Logging Data Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_create_push_sendlog.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_push_sendlog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ded2c879da29620816057de69f85d979b8ac149846a20d70dfd5595954499cb2
description: The send log stores data about each of your sends in a data extension. Only push notifications and inbox messages are included in the MobilePush (in Marketing Cloud Engagement) send log. You can use send log data in reports and other data extracts.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Push Notification Send Logging Data Extension

The send log stores data about each of your sends in a data extension. Only push notifications and inbox messages are included in the MobilePush (in Marketing Cloud Engagement) send log. You can use send log data in reports and other data extracts.

Ask your account representative to enable send logging for your account. After send logging is enabled for your account, create a data extension in Contact Builder with the PushSendLog template. Don’t make the data extension sendable.

1. In Contact Builder, on the **Data Extensions** tab, click **Create**.
2. For Creation Method, select **Create from Template**.
3. Select the **PushSendLog** template and click **Done**.
4. Name your data extension.
5. Leave the **Sendable** and **Testable** checkboxes unchecked.
6. Click **Next**.
7. Select your Data Retention setting and click **Next**.
8. The send log includes a standard set of fields. You can create more fields. If the attributes name matches the source, attributes from the Contact record or data extension are written to the SendLog.
    - PushJobID: The ID of the job, or bundle of sends, that included the push notification
    - PushTriggeredSendRequest: TokenID that is returned from the API call. When you use list and data extension sends, is the same as the PushJobID
    - PushBatchID: The ID of the batch, or bundle of jobs, for batched sends
    - SubID: The ID of the subscriber to whom the message was sent
    - DeviceID: The ID of the device that received the push notification
    - AppID: The ID of the app that received the push notification
    - LogDate: The date that this data was written to the send log
9. Click **Complete**.

In Automation Studio, run a query activity on the send logging data extension to return report data on the information contained in that data extension.