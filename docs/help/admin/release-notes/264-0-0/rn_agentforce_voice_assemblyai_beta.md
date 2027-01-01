---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b6390b024847020346765207b12b61501358196643868180571d7c13ce26280
title: Get Faster, More Consistent Transcripts of Longer Caller Answers with AssemblyAI (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_voice_assemblyai_beta.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_voice_assemblyai_beta.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80cf16f0c5b4fbaa742b2b6f09d53363239056d7dc6c629cf6b4c02ec03ba157
description: Select AssemblyAI Universal-3.6 Pro as your voice agent's listening model. Longer sentences finish up to about 2 seconds sooner than with Deepgram Nova-3, and transcripts are more consistent. Deepgram Nova-3 stays the default until you select AssemblyAI in Agent Script.
products:
  - Cross Cloud
release: "264"
---
# Get Faster, More Consistent Transcripts of Longer Caller Answers with AssemblyAI (Beta)

Select AssemblyAI Universal-3.6 Pro as your voice agent's listening model. Longer sentences finish up to about 2 seconds sooner than with Deepgram Nova-3, and transcripts are more consistent. Deepgram Nova-3 stays the default until you select AssemblyAI in Agent Script.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Foundations or Agentforce 1 editions, and [Salesforce Voice add-ons](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&language=en_US&type=5). AssemblyAI Universal-3.6 Pro isn't available in GovCloud.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note AssemblyAI Universal-3.6 Pro for Agentforce Voice is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**When:** This feature is available on a rolling basis in Salesforce orgs upgraded to Winter '27 starting the week of December 14, 2026.

**Why:** Until now, voice agents listened with Deepgram Nova-3, or with Kotoba STT for Japanese. In Salesforce testing, AssemblyAI Universal-3.6 Pro compares with Deepgram Nova-3 this way:

- Final text for long sentences arrives up to about 2 seconds sooner.
- Transcripts are more consistent.
- Sentences that end in a number don't get stuck.
- Final text for short answers can arrive about 0.1 to 0.5 seconds later.

**How:** In Agent Script, set `inbound.model.id` to `universal-3-6-pro` in the `modality voice` block. To use the model for one language, set it in that language's `inbound.model` section instead. These optional settings are specific to this model:

- `mode`: Trades speed for accuracy. Valid values are `min_latency` (the default), `balanced`, and `max_accuracy`.
- `keywords`: A list of up to 100 terms, each up to 50 characters, to boost during recognition, such as product names.
- `agent_context`: Uses the agent's context for the caller's next turn, which improves accuracy on short or ambiguous replies and on spelled-out items such as emails or IDs. Valid values are `"true"` and `"false"` (the default).

The model supports these languages:

- Arabic: `ar`
- Chinese (Mandarin): `zh_CN`
- Danish: `da`
- Dutch: `nl_NL`
- English: `en_AU`, `en_GB`, `en_US`
- Finnish: `fi`
- French: `fr`, `fr_CA`
- German: `de`
- Hindi: `hi`
- Italian: `it`
- Korean: `ko`
- Norwegian: `no`
- Portuguese: `pt_BR`, `pt_PT`
- Romanian: `ro`
- Spanish: `es`, `es_MX`
- Swedish: `sv`
- Turkish: `tr`

The model listens in one language per call and doesn't switch languages during the call. If your org, the call's language, or the call's audio isn't supported, the call uses Deepgram Nova-3. The model accepts PCM16 audio at 8 to 48 kHz or mu-law audio at 8 kHz. For complete details, see [Configure Voice Models in Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice.html).

#### See Also

- [_Agentforce Developer Guide_: Configure Voice Models in Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice.html)