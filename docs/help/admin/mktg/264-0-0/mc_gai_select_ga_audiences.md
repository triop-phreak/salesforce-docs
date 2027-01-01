---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4247259e07072d83f0a8f24f69e8efabea3f6c0cc962ab246269b114d177ca12
title: Track a Google Analytics Audience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_gai_select_ga_audiences.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_gai_select_ga_audiences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98aa23e5573c26646d2194a0c6ac278d7fedf1cbc0d682bd5c8da908306d8438
description: To use a Google Analytics audience as an entry source in Journey Builder, create the audience in Google Analytics, and then add it to the Marketing Cloud Engagement integration. When you connect an audience to Engagement, it synchronizes the audience automatically or according to a schedule that you set.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Track a Google Analytics Audience

To use a Google Analytics audience as an entry source in Journey Builder, create the audience in Google Analytics, and then add it to the Marketing Cloud Engagement integration. When you connect an audience to Engagement, it synchronizes the audience automatically or according to a schedule that you set.

Before you start, set up Engagement in your Google Analytics property by completing the [Salesforce Marketing Cloud Engagement audience integration](https://support.google.com/analytics/answer/9250031).

Build your properties and audiences on the Google Analytics 4 (GA4) platform. Google provides tools for migrating legacy properties and audiences to GA4.

1. From Engagement Setup, select **Apps**, and then select **Google Analytics Integration**.
2. Under GA4 Audiences, click **Add Audiences**.
3. Select the Google Analytics account that contains the audience that you want to track.
4. In the list of properties, select the audiences that you want to track.
5. Save your work.

The sync schedule begins 10 minutes after you select an audience and then runs daily at the same time. If you select more audiences later, syncing follows the same schedule. After the initial sync, the Google Analytics integration starts collecting metrics for the audiences that you selected.