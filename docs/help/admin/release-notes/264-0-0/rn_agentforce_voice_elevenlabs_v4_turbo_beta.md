---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02e6451b6526fb275aa62a06e9f2dcad9915ad2acadb604b80b383205be0a883
title: Pick an ElevenLabs v4 Turbo Voice for Your Voice Agent in 33 Locales (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_voice_elevenlabs_v4_turbo_beta.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_voice_elevenlabs_v4_turbo_beta.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fac1c90010d9936e43d6450b5f97782c3881004e594e02faa437aceb23046c01
description: Choose a voice from the ElevenLabs v4 Turbo catalog to speak for your voice agent in any of 33 supported locales. Set the model and a persona in Agent Script. Your agent keeps its current speaking model until you select this one.
products:
  - Cross Cloud
release: "264"
---
# Pick an ElevenLabs v4 Turbo Voice for Your Voice Agent in 33 Locales (Beta)

Choose a voice from the ElevenLabs v4 Turbo catalog to speak for your voice agent in any of 33 supported locales. Set the model and a persona in Agent Script. Your agent keeps its current speaking model until you select this one.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Foundations or Agentforce 1 editions, and [Salesforce Voice add-ons](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&language=en_US&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note ElevenLabs v4 Turbo for Agentforce Voice is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**When:** This feature is available on a rolling basis in Salesforce orgs upgraded to Winter '27 starting the week of December 14, 2026.

**Why:** ElevenLabs v4 Turbo is an optional speaking model that you can choose for your voice agent. Your agent's current speaking model doesn't change, so you decide when to switch. Previously, a voice agent spoke with ElevenLabs v3 Conversational, Flash v2, or Flash v2.5, or with Kotoba TTS for Japanese.

**How:** In Agent Script, in the `modality voice` block, set the model `id` under `outbound` to `eleven_v4_turbo`. Then set `persona_id` to a voice from the ElevenLabs v4 Turbo voice catalog that matches your agent's language. To use the model for one language only, set the same `outbound` model `id` and `persona_id` in that language's entry under `language_settings`.

The model supports these languages, in the locale codes you use in your agent's language block. Your org must have the locale enabled.

- Arabic: `ar`
- Bulgarian: `bg`
- Chinese (Mandarin): `zh_CN`
- Croatian: `hr`
- Czech: `cs`
- Danish: `da`
- Dutch: `nl_NL`
- English: `en_AU`, `en_GB`, `en_US`
- Filipino (Tagalog): `tl`
- Finnish: `fi`
- French: `fr`, `fr_CA`
- German: `de`
- Greek: `el`
- Hindi: `hi`
- Hungarian: `hu`
- Indonesian: `id`
- Italian: `it`
- Korean: `ko`
- Malay: `ms`
- Norwegian: `no`
- Polish: `pl`
- Portuguese: `pt_BR`, `pt_PT`
- Romanian: `ro`
- Slovak: `sk`
- Spanish: `es`, `es_MX`
- Swedish: `sv`
- Turkish: `tr`
- Ukrainian: `uk`

For examples, see [Configure Voice Models in Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice.html).

#### See Also

- [_Agentforce Developer Guide_: Configure Voice Models in Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice.html)