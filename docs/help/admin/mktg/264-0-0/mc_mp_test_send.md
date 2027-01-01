---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6239ed807439759bd4684a005ec81c9d2af083bdbf47f5e5a356a7126c873a5f
title: Send a Test Message to Validate Accuracy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_test_send.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_test_send.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3d44002eb49eb340f2da775b362178c01e96282e008790b9e118fa9deed614a
description: Send a test push notification, in-app message, or inbox message to a user or device to test its content and personalization attributes before you send it to customers.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Send a Test Message to Validate Accuracy

Send a test push notification, in-app message, or inbox message to a user or device to test its content and personalization attributes before you send it to customers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note Test messages consume Super Messages.

To test an inbox or outbound push message, [create the message in MobilePush](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_outbound_message.htm&release=264.0.0&type=5 "Use the Outbound Message template in MobilePush to send a push message to mobile devices based on demographic attributes.") and then send it as a test. Test sends for inbox messages expire three days after you send them.

If your message is a standard push notification or in-app message in Content Builder, test it in Journey Builder.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note

With MobilePush, you can test your message after you create it. In Journey Builder, test your message after you select the app on the message configuration page.

1. After you create the message, click **Send Test**.
2. Choose an identifier to define your test audience or target device. Select one of these options:
    
    - **Test Audience** — Select a predefined group of test users from Contact List or Data Extension.
    - **System Token** — Enter a system token to target a specific device. To find the system token, search for the value in Contact Builder. Click the value, and then copy the value in the System Token field.
    - **Device ID** — Enter a device ID to send the message to a specific device. To locate a device ID, search for the value in Contact Builder, and then click the link.
    - **Contact Key** — Enter a contact key to target an individual user. If you select a contact key that has more than 50 devices, choose up to 50 devices to send the test message to.
    
    **Send Test** isn’t available for developer-defined buttons in the app.