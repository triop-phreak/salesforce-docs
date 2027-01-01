---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adf052a4bb9a47f4d8b7868518b2fcd5e716425aa6d844e158b584dc8dac277d
title: Get More Targeted Segments in Segment-Triggered Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_marketing_cloud_segments_individuals_engagement_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_marketing_cloud_segments_individuals_engagement_records.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17421d0ed2cd07f2c8a3efed59f8acf6cde5991a33e962eb410a75d829becafe
description: Create segment-triggered flows with segments built on Individual data model object (DMO) and engagement records, not just a Unified Individual DMO. For example, create a segment of all contacts converted yesterday. This update enables more precise targeting and provides access to engagement-specific data like order details or registration information.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Get More Targeted Segments in Segment-Triggered Flows

Create segment-triggered flows with segments built on Individual data model object (DMO) and engagement records, not just a Unified Individual DMO. For example, create a segment of all contacts converted yesterday. This update enables more precise targeting and provides access to engagement-specific data like order details or registration information.

**Where:** This change applies to Lightning Experience in Marketing Cloud Growth and Marketing Cloud Advanced editions, and requires Data 360.

**How:** In a segment-triggered flow Start element, select a segment created on the Individual DMO or Engagement DMO from the segment selector.

![Segment-triggered flow segment selection](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/automate/rn_automate_flow_builder_segment_trigger_individual.png)

#### See Also

- [_Salesforce Help_: Message Campaigns](https://help.salesforce.com/s/articleView?id=sf.mktg_campaigns_message.htm&type=5&language=en_US)
- [_Salesforce Help_: Create Segment-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_segment_triggered.htm&type=5&language=en_US)
- [_Salesforce Help_: Segment-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_trigger_segment.htm&type=5&language=en_US)