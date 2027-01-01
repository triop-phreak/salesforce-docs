---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3307397aa8eff9f4b68418d85c08a6bace9a88418dcc04c34bd7238e7d66efb
title: Create an Email Send Logging Data Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_cab_create_an_email_send_logging_data_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_cab_create_an_email_send_logging_data_extension.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14440626649225c8fa92a67cc86195cd76c96494b435bac6502819159f08f31c
description: Follow these steps to create an email send logging data extension in Contact Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create an Email Send Logging Data Extension

Follow these steps to create an email send logging data extension in Contact Builder.

1. Click **Data Extensions**.
2. Click **Create**.
3. Choose the Create From Template option in the dropdown menu.
4. Choose SendLog and click **Done**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/images/icon_note.png)
    
    Note Create only one send log per MID. If the value isn't populated, any required date field in the send log data extension that has an unpopulated value uses the current time of the send.
5. Click **Select**.
6. Enter the name, external key, and description for this data extension.
7. Leave the checkbox next to **Is Sendable?** unchecked.
8. Click **Next**.
9. Enter any applicable data retention policy information and click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/images/icon_note.png)
    
    Note Data restriction is recommended as a best practice. Send logs grow large and can cause negative system performance.
10. Create fields for list attributes or data extension fields to record in the send logging data extension. By default, the application adds these fields.
    - JobID
    - ListID
    - BatchID
    - SubID
    - TriggeredSendID
    - ErrorCode
11. Click **Complete**.

#### See Also

- [Send Logging in Email Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_es_send_logging.htm&language=en_US)