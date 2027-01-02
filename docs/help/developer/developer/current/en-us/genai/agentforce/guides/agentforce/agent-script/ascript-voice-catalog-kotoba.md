---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb2e04e4fc6b11376dd5fae35b338983cbcb624ae74235f4de6120c22b515590
title: Kotoba Voices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-script/ascript-voice-catalog-kotoba.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice-catalog-kotoba.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 327a6a1c6c082457695d79a0bd7620a919ef586a13afff9b68832689049f3e45
products:
  - Agentforce
---
# Kotoba Voices

**Model type:** Listening and speaking. Kotoba provides both a speech-to-text model (Kotoba STT, for `inbound`) and a text-to-speech model (Kotoba TTS, for `outbound`). The voices on this page belong to the speaking model. The listening model doesn't have voice personas.

This page lists the Kotoba voice personas and the locales each one supports. Kotoba provides the default voice for Japanese (`ja`): if you don't set a `persona_id` for a Japanese agent, it uses the voice marked **(default)** here. Set a `persona_id` only when you want a specific voice. For how to select a model and configure a voice, see [Configure Voice Models in Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice.md).

## Japanese - ja

| Voice           | Gender | Voice ID       | Description                                                              |
| :-------------- | :----- | :------------- | :----------------------------------------------------------------------- |
| Azawa (default) | Male   | `e5d63b40f254` | Natural male voice with a composed and conversational Japanese delivery. |
| Me              | Female | `43aa916c0e61` | Natural female voice with a warm and approachable Japanese delivery.     |

## Related Topics

- [Voice Catalog for Agentforce Voice](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice-catalog.md)
- [Configure Voice Models in Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice.md)
