---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9daca49b7dd9ef8b48ef4779f49e2a54514e0a59f4db40e3335eca6d29ceaf1f
title: Create an SMS Send Logging Data Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_cab_create_a_sms_send_logging_data_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_cab_create_a_sms_send_logging_data_extension.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1284a781e91d7534fa8af8e96ec84f061738835c6fc11d2c6768ec3b21374d48
description: Follow these steps to create an SMS send logging data extension in Contact Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create an SMS Send Logging Data Extension

Follow these steps to create an SMS send logging data extension in Contact Builder.

1. Click **Data Extensions**.
2. Click **Create**.
3. Choose the **Create From Template** option in the dropdown menu.
4. Choose **SmsSendLog** and click **Done**.
5. Click **Select**.
6. Enter the name, external key, and description for this data extension.
7. Leave the checkbox next to **Is Sendable?** unchecked.
8. Click **Next**.
9. Enter any applicable data retention policy information and click **Next**.
10. Create fields for list attributes or data extension fields to record in the send logging data extension. By default, the application adds these fields.
    - SMSJobID
    - SMSTriggeredSendID
    - BatchID
    - SubID
11. Click **Complete**.

#### See Also

- [Send Logging in Email Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_es_send_logging.htm&language=en_US)