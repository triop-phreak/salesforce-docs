---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21fee39807984255da1da226dfbe345c8a399849fac2c3a74f868c5a7924af90
title: "Prioritization Example: Update the Re-engagement Journey"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_update_the_re_engagement_journey.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_update_the_re_engagement_journey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdecf91f2df0fb7694d361fbbbfc830a5a74f0a511f126890cf5200573713072
description: In this decision split prioritization example, Journey Builder updates the entry events for a re-engagement journey.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Prioritization Example: Update the Re-engagement Journey

In this decision split prioritization example, Journey Builder updates the entry events for a re-engagement journey.

The marketing manager at Northern Trails Outfitters follows these steps to configure a prioritized entry event for a re-engagement journey.

1. In Journey Builder, open the journey named Re-Engagement.
2. In the running version, click **New Draft**.
3. Hover over the entry event.
4. Click **Remove Entry**.
5. Click **Delete**.
6. Click **Configure Event**.
7. Click **Event**.
8. Select **Contact Event**, then click **Next**.
9. Under Data Extensions, select Journey Builder Prioritization, then click **Next**.
10. In the Attributes pane, navigate to Journey Builder Prioritization.
11. Find the Re-engagement attribute.
12. Configure the expression to read Re-engagement is True, then click **Next**.
13. Schedule the event as desired, then click **Next**.
14. Review the configuration settings, then click **Done**.
15. Save your changes.
16. Click **Activate**.