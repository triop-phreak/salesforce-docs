---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f246c8b99e5d816048f31304876ea16f6dc0ce3955b0a257af30c827a347a9d
title: Stream DMO Data in Near Real Time to Flow Destinations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_hsf_streaming_dmo_activation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_hsf_streaming_dmo_activation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b441e7ca806fed06b5494fbeedef53bf986700a456530121384e9df759a0dce2
description: Activate your data model object (DMO) data in near real time with the new high scale flow (HSF) streaming activation target. Use the new source object capability to monitor change events on one DMO while activating a related DMO, so you reach the right records even when the change is detected elsewhere.
products:
  - Cross Cloud
release: "264"
---
# Stream DMO Data in Near Real Time to Flow Destinations

Activate your data model object (DMO) data in near real time with the new high scale flow (HSF) streaming activation target. Use the new source object capability to monitor change events on one DMO while activating a related DMO, so you reach the right records even when the change is detected elsewhere.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting in November 2026.

**Why:** Previously, streaming DMO activation was available only for the Meta Conversion API (CAPI) destination. Now you can stream near real-time data to a high scale flow streaming activation target and reach your destination of choice through Flow. For example, when an account engagement score changes, you can monitor the account engagement DMO as the source object, and activate the related account contact DMO to reach the people who own the account instead of the corporate record.

#### See Also

- [_Salesforce Help_: Activation Type and Target Compatibility](https://help.salesforce.com/s/articleView?id=data.c360_a_publish_schedule_activation_target_compatibility.htm&type=5&language=en_US)
- [_Salesforce Help_: Streaming DMO Activation](https://help.salesforce.com/s/articleView?id=data.c360_a_dmo_activation.htm&type=5&language=en_US)