---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a23ba35b826b1830dd0e1061a3660b2947ae1cae69dd69275bc26c90d817e0b7
title: Streaming API Replay Tightening
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_streaming_api_replay_tightening.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_streaming_api_replay_tightening.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3e6bbfc9dfeeee3d68f5c3cc5e2c4c6be14ccafa060bb32ebcc23e955f39147
description: Starting with API version 68.0, the Streaming API server emits a per-channel replay watermark in ext.replay on every successful /meta/connect response. Clients can use this watermark to update their replay ID on resubscription without waiting for events to be delivered—enabling faster syncing since older events no longer need to be reprocessed.
products:
  - Cross Cloud
release: "264"
---
# Streaming API Replay Tightening

Starting with API version 68.0, the Streaming API server emits a per-channel replay watermark in ext.replay on every successful /meta/connect response. Clients can use this watermark to update their replay ID on resubscription without waiting for events to be delivered—enabling faster syncing since older events no longer need to be reprocessed.

**Where:** This change applies to Developer, Enterprise, Performance, and Unlimited editions.