---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b6bed83427ba8a0e8d3f8ac11d35f714c4df7d37cbb5e76ad1ef47dc317550d
title: Configure an Existing Content Builder Carousel Message in Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_configure_cb_carousel_in_jb.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_configure_cb_carousel_in_jb.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f34e6f15341c1791552e7893ce723461558df45092079faf61fdb477f500ee8
description: Use a carousel message in a LINE Message activity to power Journey Builder sends to Marketing Cloud Engagement contacts in a journey. A carousel message is a LINE message that can include 10 different messages within one carousel. To create LINE messages, your account must have LINE channels enabled. To learn more about how to get LINE access and channels, contact your Marketing Cloud Engagement account representative. You can add carousel messages that you created in Content Builder to a Journey Builder LINE activity.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure an Existing Content Builder Carousel Message in Journey Builder

Use a carousel message in a LINE Message activity to power Journey Builder sends to Marketing Cloud Engagement contacts in a journey. A carousel message is a LINE message that can include 10 different messages within one carousel. To create LINE messages, your account must have LINE channels enabled. To learn more about how to get LINE access and channels, contact your Marketing Cloud Engagement account representative. You can add carousel messages that you created in Content Builder to a Journey Builder LINE activity.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_important.png)

Important To create journeys with LINE, select a data extension that has a contact key as the primary key, and relate the contact key to the subscriber key. Ensure that the selected contact key has a LINE address ID associated with it. To add Email or SMS activities to your journey, check that your data extension has email and mobile attributes. Journeys with LINE plus Push or Inbox activities aren’t supported.

1. In Journey Builder, drag the **LINE Message** activity to the canvas.
2. Click the **LINE Message** activity, and add a name and description.
3. To access an existing message, click **Select Message**, and select your message from Content Builder Messages.
4. Click **Summary**.
5. Next to Message Configuration, click **Edit**.
6. Select your LINE channel from the dropdown.
7. Click **Save Message and Return**.
8. Click **Summary**.
9. To view a detailed version of your message, click **Detail View**.
10. To get a subscriber-level preview for your message, click **Subscriber Preview**.
11. Click **Done**.