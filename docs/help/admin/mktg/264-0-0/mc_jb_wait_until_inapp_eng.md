---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11381d842bc5d1461afaef4702fd5561b7945bcf16accba276240b861a03c04a
title: Configure a Wait Until In-App Engagement Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_wait_until_inapp_eng.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_until_inapp_eng.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c310ba888ae41f0aec5274ed5888cefd37188fb0d0ba9dd9195cc3041f582f7e
description: Orchestrate a journey and react in real time based on whether the contact interacts with an in-app message within a certain period. If the engagement doesn’t occur within the predefined time, you can send the contact on an alternate path.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure a Wait Until In-App Engagement Activity

Orchestrate a journey and react in real time based on whether the contact interacts with an in-app message within a certain period. If the engagement doesn’t occur within the predefined time, you can send the contact on an alternate path.

1. Create a push notification in Journey Builder, or configure an existing Content Builder In-App Message.
2. Drag the **Wait Until In-App Engagement** activity onto the journey canvas immediately after your configured In-App Message activity.
3. Click the **Wait Until In-App Message Engagement** activity.
4. Select one of these engagement types to listen for.
    - Display
    - Dismiss
    - Button Click
5. Click **Edit** in the Maximum Wait Duration tab.
6. Select your duration.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note Select a wait duration of up to 7 days or 168 hours. If the engagement event doesn't occur within this period, the contact follows the No Event path.
7. To review your configuration, click **Summary**.
8. Click **Done**.
9. Configure the rest of your journey, and then click **Activate**.

When a journey version containing a Wait Until Event activity is in Finishing status, events are ignored. Contacts are held in the Wait Until Event activity and exit at the configured Maximum Wait Duration time.