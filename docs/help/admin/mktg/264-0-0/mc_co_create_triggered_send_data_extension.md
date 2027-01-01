---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65672249ebcba0d03acdfb77d8791269bc6172ef1391cb245792cae204271f27
title: Create a Triggered Send Data Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_create_triggered_send_data_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_create_triggered_send_data_extension.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2a8326bbe00856123391590b36efe4277d6cc3c4531974256f3c3ee55427f34
description: For this Marketing Cloud Connect for Marketing Cloud Engagement tutorial example, create a dynamic triggered send for new and closed cases using the same email content and triggered send definition.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Create a Triggered Send Data Extension

For this Marketing Cloud Connect for Marketing Cloud Engagement tutorial example, create a dynamic triggered send for new and closed cases using the same email content and triggered send definition.

One triggered send definition and one email can generate two different emails based on the case status.

1. In Marketing Cloud, navigate to **Email Studio**.
2. Under Subscribers, click **Data Extensions**.
3. Click **Create**.
4. Select **Standard Data Extension (Default)**.
5. Click **OK**.
6. Select **Create from Template**.
7. Select **TriggeredSendDataExtension**.
8. Click **OK**.
9. Rename the new data extension. For example, Case Closed Send Email.
10. Click **Next**.
11. Select **Data Retention Policies** or accept the default as **Off**.
12. Click **Next**.
13. Add two new text fields named SObject and RecordId with Nullable selected for each.
14. Set Data Type as **Text**.
15. Set Length as **50**.
16. Set Nullable as **Selected**.
17. Under Send Relationship, select **Subscriberkey relates to Subscribers on Subscriber Key**.
18. Click **Create**.