---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f52e054d14d9cfbf2334620a3f94410171744072a95df46df2b75d0792ca87b2
title: "Prioritization Example: Update the Abandoned Cart Journey"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_update_the_abandoned_cart_journey.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_update_the_abandoned_cart_journey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd3c6f86423742f73b585bcbcd299b1007d16af889db196c0a755ba480ca9abf
description: In this decision split prioritization example, Journey Builder updates the entry events for an abandoned cart journey.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Prioritization Example: Update the Abandoned Cart Journey

In this decision split prioritization example, Journey Builder updates the entry events for an abandoned cart journey.

The marketing manager at Northern Trail Outfitters follows these steps to configure a prioritized entry event for an abandoned cart journey.

1. In Journey Builder, open the journey named Abandoned Cart.
2. In the running version, click **New Draft**.
3. Hover over the entry event.
4. Click **Remove Entry**.
5. Click **Delete**.
6. Click **Configure Event**.
7. Click **New Event**.
8. Select **Contact Event** then click **Next**.
9. Under Data Extensions, select Journey Builder Prioritization, then click **Next**.
10. In the Attributes pane, navigate to Journey Builder Prioritization.
11. Find the AbandonedCart attribute.
12. Confirm that the expression reads AbandonedCart is True and click **Next**.
13. Schedule the event, then click **Next**.
14. Review the configuration settings.
15. Click **Done**, then Save your changes.
16. Click **Activate**.