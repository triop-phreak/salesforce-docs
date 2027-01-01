---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c73fddec519cfe8ed45f6ab1d1332dc8fc128b5e70f8bd3933085e3f8c525a8b
title: Manage Your Marketing Cloud Engagement SMS Codes in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_unified_sms.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_unified_sms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f69ab94e9b975892d0c5c94d7cb64569818d01b6c0259e6851e9669614ae417c
description: Use your existing United States and Canada Marketing Cloud Engagement SMS short codes and long codes in Marketing Cloud Next. By sharing codes across platforms, you can unify your messaging strategy and manage outbound and inbound traffic for both Journey Builder and Flows from a single code.
products:
  - Marketing
release: "264"
---
# Manage Your Marketing Cloud Engagement SMS Codes in Marketing Cloud Next

Use your existing United States and Canada Marketing Cloud Engagement SMS short codes and long codes in Marketing Cloud Next. By sharing codes across platforms, you can unify your messaging strategy and manage outbound and inbound traffic for both Journey Builder and Flows from a single code.

**Considerations**

- Recreate blockout windows, and the opt-in, opt-out, and help keywords and their associated response messages in the next-gen app. These objects don't migrate from Engagement.
- After you've shared codes, consent is managed in Marketing Cloud Next for both apps. After you've migrated SMS codes, create any keywords in the next-gen app.

1. From Setup, use the Quick Find to search for **Marketing Cloud Engagement** and select **Connect Data**.
2. Go to the **SMS Readiness for Marketing Cloud Next** section and click **Manage**.
3. Select the US and Canada codes that you want to share.
4. Click **Share Codes**.
5. After you get an email confirmation that your codes are active, configure consent for each code.
6. Use the Quick Find to search for **SMS Codes**.
7. Select a code and go to the **Consent** tab.
8. Recreate blockout windows, and the opt-in, opt-out, and help keywords and their associated response messages.
9. After you configure consent, go to the **Details** tab.
10. In the **Capabilities** section, click **Activate**.
11. Configure default incoming messages. In the **Process Incoming Messages** section, select your default app for incoming messages.
    - **Engagement**: Routes all unsolicited incoming messages (that aren't actively waiting for a next-gen Flow) directly. Any custom campaign keywords that you've built in Engagement route through MobileConnect.
    - **Conversational Messaging**: All unsolicited incoming messages route directly to Service Cloud for agent conversations. If you select this option, incoming default messages don't route to Engagement.
12. Save your changes.