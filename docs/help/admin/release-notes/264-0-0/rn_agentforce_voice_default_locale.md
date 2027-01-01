---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f4c9724875a7a0559967bbbe0999931c60c0d87dfda2809ade4b98c3dbb349f
title: Start Voice Calls in the Language You Set for Voice
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_voice_default_locale.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_voice_default_locale.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57e99b82309736f7ef10b3a9812890130d3a8f79937baa4e3f59d3aee13f27b9
description: Your agent's voice calls now start in the default language you configure under the voice settings in Agent Script. The speech model, voice, and replies all match that language. If your voice default differs from your agent's top-level default, calls follow the voice default.
products:
  - Cross Cloud
release: "264"
---
# Start Voice Calls in the Language You Set for Voice

Your agent's voice calls now start in the default language you configure under the voice settings in Agent Script. The speech model, voice, and replies all match that language. If your voice default differs from your agent's top-level default, calls follow the voice default.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions, and [Salesforce Voice add-ons](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&type=5&language=en_US).

**When:** This change is available on a rolling basis in Salesforce orgs starting the week of December 7, 2026.

**How:** In your agent's Agent Script, set `default_locale` under the [`modality voice` block](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-blocks.html#modality-block) to the language that calls should start in, and then publish a new version of the agent. For example, if the top-level `default_locale` is fr\_CA and the voice `default_locale` is en\_US, calls used to start in French. Now they start in English, with the en\_US speech model, voice, and replies. Agentforce Builder already showed the voice default as the primary language, so calls now match what you see there. To keep calls starting in the top-level language, set the voice `default_locale` to that language. This change applies to existing and new agents. Agents with no voice `default_locale`, or whose voice and top-level defaults match, aren't affected.

#### See Also

- [_Agentforce Developer Guide_: Modality Block](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-blocks.html#modality-block)