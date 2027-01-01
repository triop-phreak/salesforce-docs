---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec3478eab701242284a2fa6661b3de11cc24938cb853cc97b428eadf8acf6205
title: Opt In to ElevenLabs Scribe v3 Live for Your Voice Agent's Listening Model (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_voice_scribe_v3_live_beta.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_voice_scribe_v3_live_beta.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2179c06d5eb3f32d93c2f487a641de822e6795a4a7ba273bcfe24e578fee262
description: Choose ElevenLabs Scribe v3 Live as your voice agent's listening model in Agent Script, for the whole agent or for one language. Your agent keeps its current listening model until you make that change, so existing agents don't change behavior.
products:
  - Cross Cloud
release: "264"
---
# Opt In to ElevenLabs Scribe v3 Live for Your Voice Agent's Listening Model (Beta)

Choose ElevenLabs Scribe v3 Live as your voice agent's listening model in Agent Script, for the whole agent or for one language. Your agent keeps its current listening model until you make that change, so existing agents don't change behavior.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Foundations or Agentforce 1 editions, and [Salesforce Voice add-ons](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&language=en_US&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note ElevenLabs Scribe v3 Live for Agentforce Voice is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**When:** This feature is available on a rolling basis in Salesforce orgs upgraded to Winter '27 starting the week of December 14, 2026.

**Why:** Scribe v3 Live is an optional listening model that you can choose for your whole agent or for one language. Your agent's default listening model doesn't change, so you decide when to switch. Previously, voice agents listened with Deepgram Nova-3, or with Kotoba STT for Japanese.

**How:** In Agent Script, set `inbound.model.id` to `scribe_v3_live` in the `modality voice` block to use the model for the whole agent. To use it for one language, set the same `inbound.model.id` in that language's entry under `language_settings`.

The model supports these languages, in the locale codes you use in your agent's language block. Your org must have the locale enabled.

- Arabic: `ar`
- Bulgarian: `bg`
- Chinese (Mandarin): `zh_CN`
- Croatian: `hr`
- Czech: `cs`
- Danish: `da`
- Dutch: `nl_NL`
- English: `en_AU`, `en_GB`, `en_US`
- Finnish: `fi`
- French: `fr`, `fr_CA`
- German: `de`
- Greek: `el`
- Hindi: `hi`
- Hungarian: `hu`
- Indonesian: `id`
- Italian: `it`
- Japanese: `ja`
- Korean: `ko`
- Malay: `ms`
- Norwegian: `no`
- Polish: `pl`
- Portuguese: `pt_BR`, `pt_PT`
- Romanian: `ro`
- Slovak: `sk`
- Spanish: `es`, `es_MX`
- Swedish: `sv`
- Tagalog: `tl`
- Turkish: `tr`
- Ukrainian: `uk`

For examples, see [Configure Voice Models in Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice.html).

#### See Also

- [_Agentforce Developer Guide_: Configure Voice Models in Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice.html)