---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb0ad41173b5fcc831a7b636827f2cd688e8418d5921e90c11d425bbb5d3fae2
title: Enable GUIDs for Industries CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enable_guids.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enable_guids.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec1a82e90c8ec6822f67c2aba055865b77968b1123141163d4a0a30a1fe9bb46
description: "To enable the GUID performance feature:"
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enable GUIDs for Industries CPQ

To enable the GUID performance feature:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Do not turn on this setting unless a review of the existing custom code has been performed.

1. From the App Launcher, click CMT Administration.
2. Click CPQ Configuration Setup.
3. Click the Edit icon for **UseAssetReferenceIdForParentAndRoot**.
4. Change the **Setup Value** to True.