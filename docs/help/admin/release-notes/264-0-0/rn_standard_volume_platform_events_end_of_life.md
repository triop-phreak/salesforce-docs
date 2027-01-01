---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27855e61454084552a9ad41553a76e490501a6cbb9f2d7a93b9ccd1c7d2ab927
title: Standard Volume Platform Events End of Life
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_standard_volume_platform_events_end_of_life.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_standard_volume_platform_events_end_of_life.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe7fa1b77c508849bceb7d8c2c881f49614cd5be5080dfb3b9218f7dae257e42
description: Standard volume platform events will be retired on December 15, 2026. Easily migrate your standard volume platform events to high volume platform events with the click of a button to prepare for this change.
products:
  - Cross Cloud
release: "264"
---
# Standard Volume Platform Events End of Life

Standard volume platform events will be retired on December 15, 2026. Easily migrate your standard volume platform events to high volume platform events with the click of a button to prepare for this change.

**Where:** This change applies to Developer, Enterprise, Professional, and Unlimited editions.

**When:** Migrate your standard volume platform events to high volume platform events before December 15, 2026.

**Why:** Standard volume platform events are being retired.

**How:** Ensure all publish activity has stopped and all subscribers, including triggers and flows, are done processing. Navigate to Setup —> Platform Events and click the migration button. This will migrate all of your standard volume platform events to high volume platform events. You will receive an email when each migration is complete. It usually takes about 15 minutes to migrate each standard volume platform event, but the migration could run for longer in rare circumstances, up to 24 hours. While the migration is running, publishes won't work and you'll be unable to create new triggers or flows until the migration finishes.