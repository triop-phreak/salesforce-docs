---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bc5f18c96dcb519339115318a8d2db2832417f399c77dacb89149855e887d71
title: Build Cross-Channel Journeys Using API Activations in Data 360 (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cdp_2026_spring_API_Activation_GA.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_API_Activation_GA.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32f2e20def3cb88fa9c8481920855c994ecaf22106f4c6259c844a6169d4367d
description: Integrate Data 360 API activations directly into Flow Builder to build multi-channel customer journeys. You can start the journey from either a segment-triggered flow or an activation-triggered flow, and use composable building blocks from Salesforce Flow to bridge gaps between different touchpoints and channels within a single, unified flow. Use flow's inherent scheduling to orchestrate the journey independent of segment publish schedules.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Build Cross-Channel Journeys Using API Activations in Data 360 (Generally Available)

Integrate Data 360 API activations directly into Flow Builder to build multi-channel customer journeys. You can start the journey from either a segment-triggered flow or an activation-triggered flow, and use composable building blocks from Salesforce Flow to bridge gaps between different touchpoints and channels within a single, unified flow. Use flow's inherent scheduling to orchestrate the journey independent of segment publish schedules.

**Why:** Create complex, end-to-end lifecycle journeys that adapt instantly to customer behavior ensuring every customer interaction is connected and timely. For example, if a newly onboarded customer hasn’t claimed their welcome bonus via email, invoke an activation to retarget them to other targets such as Google Ads or Meta, using a single flow.

All the targets that are currently supported for activations in Data 360 can be used in Salesforce Flow. These include file storage targets (Amazon S3, SFTP, GCS, Azure), Marketing Cloud, Sales Cloud, and strategic partners (Google Ads, Meta, LinkedIn).

**Where:** This change applies to Data 360 in the Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is generally available starting in April 2026.

#### See Also

- [_Salesforce Help_: Create an API Activation in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_api_activation.htm&language=en_US)
- [_Salesforce Help_: Create a Segment-Triggered Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_segment_triggered.htm&language=en_US)
- [_Salesforce Help_: Automate Data Delivery with Activation-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_activation_triggered_flow.htm&language=en_US)