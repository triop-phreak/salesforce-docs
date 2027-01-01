---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0a1dddd4e295c719a8d5ab4fbccaabb8674e592b7c4812a3f833f2c8f973009
title: Change the Polling Interval for External Change Data Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/external_object_change_tracking_polling_interval.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.external_object_change_tracking_polling_interval.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b97f8e665559f49564009398c7fab4bc3b667c1e21008616e6a8aad1fddf845
description: By default, the external change data capture feature polls the external system every 30 minutes for tracked changes. You can change the interval to poll the external system as frequently as every 5 minutes.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Change the Polling Interval for External Change Data Capture

By default, the external change data capture feature polls the external system every 30 minutes for tracked changes. You can change the interval to poll the external system as frequently as every 5 minutes.

1. From Setup, enter External Data Sources in the Quick Find box, then select **External Data Sources**.
2. Next to the name of the external data source, click **Edit**.
3. In the Polling Interval for External Change Data Capture field, enter the number of seconds between polling.
4. Click **Save**.