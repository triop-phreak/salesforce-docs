---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01af38c353155c7c029e9e0791bf2fd5d4ddf1cd407a2400fdfd3e11e2ce9f12
title: Configure a Wait Until Push Event Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_wait_until_push_eng.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_until_push_eng.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a3759743b8ab1e658c7f9d118c3f28855b0b6a6287b4e3b5afb3267430315ea
description: Orchestrate a journey and react in real time based on whether the contact opens a push notification within a certain period. If the engagement doesn’t occur within the predefined time, you can send the contact on an alternate path.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure a Wait Until Push Event Activity

Orchestrate a journey and react in real time based on whether the contact opens a push notification within a certain period. If the engagement doesn’t occur within the predefined time, you can send the contact on an alternate path.

1. Create a push notification in Journey Builder, or configure an existing Content Builder push notification.
2. Drag the **Wait Until Push Event** activity onto the journey canvas immediately after your configured Push Notification activity.
3. Click the **Wait Until Push Event** activity.
4. Click **Edit** in the Maximum Wait Duration tab.
5. Select your duration.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note Select a wait duration of up to 7 days or 168 hours. If the engagement event doesn't occur within this period, the contact follows the No Event path.
6. To review your configuration, click **Summary**.
7. Click **Done**.
8. Configure the rest of your journey, and then click **Activate**.

When a journey version containing a Wait Until Event activity is in Finishing status, events are ignored. Contacts are held in the Wait Until Event activity and exit at the configured Maximum Wait Duration time.