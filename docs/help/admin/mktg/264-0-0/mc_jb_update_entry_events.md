---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1c4b8b65ee11b7a70902677c091fd53e0551eb502b6d2db2d2a122e3d6cd321
title: "Prioritization Example: Update Entry Event"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_update_entry_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_update_entry_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58bc0241a1b3ab9fd3dca3eb22ccebd1b3948fa464805e3dd7433830415db927
description: In this decision split prioritization example, Journey Builder updates the entry events for a post-purchase confirmation and follow-up journey.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Prioritization Example: Update Entry Event

In this decision split prioritization example, Journey Builder updates the entry events for a post-purchase confirmation and follow-up journey.

The marketing manager at Northern Trail Outfitters follows these steps to configure a prioritized entry event for a post-purchase confirmation and follow-up journey.

1. In Journey Builder, open the journey named Post Purchase Confirmation and Follow-Up.
2. In the running version, click **New Draft**.
3. Click **Event**.
4. Click **Back**.
5. Under Data Extensions, select **Journey Builder Prioritization**, then click **Next**.
6. In the Attributes pane, navigate to Journey Builder Prioritization.
7. Find the PostPurchase attribute.
8. Confirm that the expression reads PostPurchase is True, then click **Next**.
9. Schedule the event, then click **Next**.
10. Review the configuration settings and click **Done**.
11. Save your changes.
12. Click **Activate**.