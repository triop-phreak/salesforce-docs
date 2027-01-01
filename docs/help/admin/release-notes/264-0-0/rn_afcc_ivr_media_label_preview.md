---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f349a640b8ad4a4c5ee5eb9dc155fcd6830dc67dbf5ed99940b420e2eda35d18
title: Preview Media Label Audio Before Publishing Your IVR Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_afcc_ivr_media_label_preview.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_afcc_ivr_media_label_preview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8978835b6b21d1075f91cfd82b255b7c388158140c6f995b7d62ff951a84bf1
description: Verify that the right audio plays when you configure IVR prompts with media labels. Preview audio directly from the Play Prompt configuration in Flow Builder, the same way you preview text-to-speech prompts. Previously, only text-to-speech prompts were available for preview, requiring you to publish and test the full IVR flow to verify media label audio.
products:
  - Cross Cloud
release: "264"
---
# Preview Media Label Audio Before Publishing Your IVR Flow

Verify that the right audio plays when you configure IVR prompts with media labels. Preview audio directly from the Play Prompt configuration in Flow Builder, the same way you preview text-to-speech prompts. Previously, only text-to-speech prompts were available for preview, requiring you to publish and test the full IVR flow to verify media label audio.

**Where:** This change is available in Salesforce orgs with this [telephony model](https://help.salesforce.com/s/articleView?id=service.voice_telephony_models.htm&language=en_US).

- Salesforce Voice (Native Telephony)

**How:** In Flow Builder, configure a Play Prompt action and select a media label as the prompt source. Click **Preview** to hear the audio associated with that media label before you save or activate your flow.