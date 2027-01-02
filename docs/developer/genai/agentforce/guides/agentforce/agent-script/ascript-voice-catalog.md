---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d892326482c110d875502c9719da45850291fd9a350dc31983249f20a1c8047
title: Voice Catalog for Agentforce Voice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-script/ascript-voice-catalog.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice-catalog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9abd6f61dad389f2ef3199a67e63f5a061afc57b772b6ee5e4cc7cf3ca7fe365
products:
  - Agentforce
---
# Voice Catalog for Agentforce Voice

This catalog lists the voice personas available for each Agentforce Voice model. To set a voice, open the page for your selected model, find the voice in your locale, and use its **Voice ID** as the `persona_id` in the `modality voice` block. For how to select a model and configure a voice, see [Configure Voice Models in Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice.md).

On each model page, the voice marked **(default)** is the one the agent uses for that locale when you don't set a `persona_id`.

**note:** - This catalog is a snapshot of the supported voices and can change from release to release. The same voice can appear in more than one model's list, but its Voice ID differs between them. Always use the Voice ID from the page for the model you selected.

## ElevenLabs v3 Conversational Voices

ElevenLabs v3 Conversational is a speaking-only (text-to-speech) model and the default speaking model for most languages. See [ElevenLabs v3 Conversational Voices](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice-catalog-v3-conversational.md).

## ElevenLabs Flash v2.5 Voices

ElevenLabs Flash v2.5 is a speaking-only (text-to-speech), lower-latency model you select in Agent Script. Use it for non-English languages. See [ElevenLabs Flash v2.5 Voices](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice-catalog-flash-2-5.md).

## ElevenLabs Flash v2 Voices

ElevenLabs Flash v2 is a speaking-only (text-to-speech), lower-latency model you select in Agent Script for English locales. See [ElevenLabs Flash v2 Voices](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice-catalog-flash-2.md).

## ElevenLabs v4 Turbo Voices

ElevenLabs v4 Turbo is a speaking-only (text-to-speech) model you select in Agent Script. See [ElevenLabs v4 Turbo Voices](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice-catalog-v4-turbo.md).

## Kotoba Voices

Kotoba is a Japanese (`ja`) model for both listening (speech-to-text) and speaking (text-to-speech). Its speaking voices include the default voice for that locale. See [Kotoba Voices](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice-catalog-kotoba.md).

## Related Topics

- [Configure Voice Models in Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice.md)
- [Agent Script Blocks](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-blocks.md)
- [ElevenLabs](https://elevenlabs.io/)
