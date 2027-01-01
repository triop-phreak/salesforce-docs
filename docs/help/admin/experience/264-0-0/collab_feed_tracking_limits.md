---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34b450eb5cffa589a1f977d4c3ff17325c2706a778a8fc8d0d33fe15adbc86a8
title: Feed Tracking Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_feed_tracking_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_feed_tracking_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fca7db3421695f3c49ad746e9d1871b2dabe19bde4f7a23c4e91f147c6d034c5
description: Here are some limitations on tracking objects, fields, and topics.
products:
  - Experiences
release: "264"
---
# Feed Tracking Limitations

Here are some limitations on tracking objects, fields, and topics.

- Reports on feed activities don’t include information about system-generated posts.
- When feed tracking is enabled for person accounts, users can follow and see updates to account fields, but not to contact fields.
- Feed tracking for events doesn't include requested meetings. Requested meetings are tracked only after they’re confirmed and become events.
- User can follow activities and knowledge articles in a Chatter feed. However, the ![green plus](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/eop_follow.png) **Follow** button in the Action column for activity and knowledge article list views isn’t available.
- When feed tracking is enabled for Knowledge, the feed always refers to knowledge articles by the name they’re given when created. If a knowledge article is renamed, this change isn’t reflected in the feed.
- If you disable feed tracking for topics, users can’t follow new topics. They can continue to follow the topics they followed when feed tracking was enabled. The followed topics count toward the maximum number of things they can follow. Use the Connect REST API to stop following topics after feed tracking is disabled.
- Automated cleanup periodically removes older tracked feed updates that have no likes or comments. Tracked feed updates on Case records aren’t removed by this process; they’re retained for audit and compliance purposes.
- Most feed tracking changes are reported in the What I Follow feed. However, users’ own changes to tracked fields are reported in their profile feeds instead.
- When an object owner is transferred using the mass transfer record feature, the feed doesn't capture the action. The object owner change action is captured on the feed when a transfer is done manually.
- When feed tracking is enable for the Activity object, the Task field can't be selected for tracking. Task is an internal Salesforce field that indicates the type of activity represented by the record and can't be updated once set.

## Feed Tracking Limitations on External Objects

- Field history tracking isn’t available for external objects.
- Record feeds aren’t available for Salesforce Connect external objects that map to high-data-volume external data sources.