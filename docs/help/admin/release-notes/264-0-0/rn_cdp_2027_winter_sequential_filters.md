---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5b8ae711a3e7f403c364840d2b86f0f7eacc542a028c4062b4e66afe8c5eccf
title: Build Segments Based on Event Sequences, Including Missing Follow-Up Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_sequential_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_sequential_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f27b2f1f6b0732f46cf53321665b591eed6cd6003f4b8b9cf17b21f8b4a0c390
description: Build more precise segments by defining the order and timing of engagement events. Sequential filters let you identify individuals who complete an event sequence, such as clicking an email and then completing an order within a defined time window. They also let you identify individuals who started a sequence but didn't complete a later event in time.
products:
  - Cross Cloud
release: "264"
---
# Build Segments Based on Event Sequences, Including Missing Follow-Up Events

Build more precise segments by defining the order and timing of engagement events. Sequential filters let you identify individuals who complete an event sequence, such as clicking an email and then completing an order within a defined time window. They also let you identify individuals who started a sequence but didn't complete a later event in time.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting in November 2026.

**Why:** Standard AND/OR filters identify individuals who performed events, but they don't establish the order in which the events occurred or the time between them. Sequential filters help you model time-bound customer journeys, including conversion, follow-up, and non-conversion scenarios.

**How:** In the Segment Canvas, select an Include or Exclude container built on an engagement DMO, and turn on **Enable Sequencing**. Add a **Then** connector to qualify individuals who completed a second action after a first, or a **Then Not** connector to qualify individuals who didn't complete a second action in time. Calculate the population count to preview your audience, then save the segment. After you enable sequencing for a container, you can't disable it. Delete the sequence container and add a new aggregation container if you need to return to standard matching.

#### See Also

- [_Salesforce Help_: Sequential Filters in Segmentation](https://help.salesforce.com/s/articleView?id=data.c360_a_sequential_filters.htm&type=5&language=en_US)
- [_Salesforce Help_: Build a Segment Based on a Sequence of Events](https://help.salesforce.com/s/articleView?id=data.c360_a_build_sequential_segment.htm&type=5&language=en_US)