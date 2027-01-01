---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86e0fa901c53bad14fd182b29d840691bf6503768457d273a093ea47555536de
title: Subscriber Preview and Test Send
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_subscriber_preview_test_send.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_subscriber_preview_test_send.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fcafef49d18c34eabd6fa39c3e68cce654679b488f689a93a8aff24acd59665
description: Subscriber Preview and Test in Email Studio is a rendering of an email as viewed by a recipient. After the initial subscriber preview, consider proceeding through the rest of the recipients to see previews for each subscriber. The preview feature doesn’t display in a particular operating system or email client.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Subscriber Preview and Test Send

Subscriber Preview and Test in Email Studio is a rendering of an email as viewed by a recipient. After the initial subscriber preview, consider proceeding through the rest of the recipients to see previews for each subscriber. The preview feature doesn’t display in a particular operating system or email client.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note Selecting a subscriber for preview does not send them an email. Preview and Test sends the test email only to the addresses you enter in the **Recipients** tab. Marketing Cloud Engagement uses the selected subscriber’s data strictly to render personalization and dynamic content.

To preview recipients for a data extension, the data extension must meet one of these criteria:

- Contains an email address field type
- Is linked to the subscriber table via the Subscriber ID
- Is linked to the subscriber table via the Subscriber Key

After you select a subscriber, you can use Test Send to send the email. For example, send the email to your own inbox to view how the email appears in your email client.

If you change the subscriber attributes in subscriber preview, unsubscribe from a test email that you send, or access the subscriber's profile center and make changes, those changes permanently apply to that subscriber.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_tip.png)

Tip Create a test subscriber whose properties you can change as needed for previewing and testing links.

A test send counts as a send in the application and against the threshold you purchased. If the subscriber you select for the preview has a status of unsubscribed, bounced, or held the generated preview doesn’t deliver any test send. If sending to a data extension, you don’t see the status of that subscriber as that is kept at the All Subscribers level. The preview and test send appears to send, if that subscriber is unsubscribed, bounced, or held at the All Subscribers level the send doesn’t occur. The All Subscribers level contains the default status for data extensions. To see if the subscriber you chose is unsubscribed, search for the subscriber.

- **[Perform a Subscriber Preview and Test Send](https://help.salesforce.com/s/articleView?id=mktg.mc_es_perform_subscriber_preview_test_send.htm&release=264.0.0&type=5)**  
    Follow these steps to perform a subscriber preview and test send in Email Studio.
- **[Litmus Email Previews in Content Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_es_litmus_email_previews_in_email_studio.htm&release=264.0.0&type=5)**  
    When you use Content Builder in Marketing Cloud Engagement, you can preview emails across 90+ browsers, devices, and clients. Configure in Litmus which browsers, devices, and clients you want to preview. Access Litmus on the Preview and Test screen of the Content Builder editor.