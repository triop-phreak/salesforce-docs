---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c25a53b1da5852890f877d2011218bc7e81c61ca9e2569869f95f4b75ab1eeb
title: Recent Single Sends Dashboard View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_recent_single_send_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_recent_single_send_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3201948b754f36d58713d88e193e56220310f9f1c6623bbdf5bb6134313220e4
description: View metrics for sent Single Send journeys in the Recent Single Sends tab of the Journeys Dashboard in Journey Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Recent Single Sends Dashboard View

View metrics for sent Single Send journeys in the Recent Single Sends tab of the Journeys Dashboard in Journey Builder.

In Journey Builder, go to the Journeys Dashboard, and click **Recent Single Sends**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note The number under each activity reflects the contacts who entered the journey. To review more detailed analytics, click the activity.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note There’s a 1-hour delay for these metrics.

- Journey: The name of the journey
- Status: Shows that the journey is sent
- Channel: The type of message sent
- Sent Date: When the journey was sent

Each channel displays different metrics. Metrics not specified for a channel remain blank.

## Email

- Delivery: The number and percentage of messages sent minus the number of bounces
- Opens: The number and percentage of unique opens, excluding duplicate opens for a single contact
- Clicks: The number and percentage of unique clicks, excluding duplicate clicks for a single contact
- Bounces: The number and percentage of messages that bounced
- Unsubscribes: The number and percentage of unsubscribes

## Push

- Delivery: Number of messages sent to mobile devices
- Opens: Number of unique opens for the message, excluding duplicate opens for a single mobile device

## SMS

- Delivery: Number of messages sent to mobile devices
- Clicks: The number and percentage of unique clicks, excluding duplicate clicks for a single contact