---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b09dbf71fe010a5b14725d7834d19f8bdc250d0c53d38a329f27fd95c35730d9
title: User Triggers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_triggered_campaign_trigger_types_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_types_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e862f84e6cb9e275bab25e2baa5d2a1e122e2a9bee1c19e2ce051229ca034d7
description: A user trigger activates a campaign based on user behavior.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# User Triggers

A user trigger activates a campaign based on user behavior.

- **[Segment Membership Triggers](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_segment_membership.htm&release=264.0.0&type=5)**  
    A segment membership trigger activates when a user joins or leaves a segment that you select. Marketing Cloud Personalization updates the segments in real time, so you can use the triggers to immediately respond to specific user actions. If you select multiple segments, the user must join or leave only one of the segments to qualify for the campaign.
- **[Cart Abandonment Trigger](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_cart_abandonment.htm&release=264.0.0&type=5)**  
    Use the Cart Abandonment trigger to reengage a customer who leaves items in their cart. When a customer has at least one item in their cart, ends their visit, and is inactive for 30 minutes, they’re eligible for a Cart Abandonment trigger. This trigger activates when a user adds an item to their cart but doesn’t complete the purchase in the same web session. This trigger activates only one time for a cart, unless the user changes the cart contents. It activates again if the customer adds items, removes items, or updates item quantities in the cart.
- **[Browse Abandonment Trigger](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_browse_abandonment.htm&release=264.0.0&type=5)**  
    Use the Browse Abandonment trigger to reengage a customer who spent time viewing a product but didn’t purchase it. A Browse Abandonment campaign activates when the customer ends their visit, is inactive for 1 hour, and satisfies trigger rules that you set. If you upload event data for the user through the Event API, the user is considered active during that event.
- **[Event Action Trigger](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_event_action.htm&release=264.0.0&type=5)**  
    Use the Event Action trigger if you want to trigger a campaign based on an action instead of using a segment. This trigger activates immediately when a qualified user completes any of the actions you define.