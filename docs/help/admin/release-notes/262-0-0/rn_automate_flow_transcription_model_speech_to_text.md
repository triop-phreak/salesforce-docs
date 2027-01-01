---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a05f878681c2b22ef1063f4437412560211cc47fb4d604cf0087803758c31ca
title: Choose a Transcription Model for Converting Audio to Text
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_transcription_model_speech_to_text.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_transcription_model_speech_to_text.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0dfd5e64e212f4caa2b8fe15e13016addd34b4d9d72f34a19bc9f6665696dfd
description: Get more control over how your audio is transcribed. The Transcription Model parameter provides two models, Whisper V3 Turbo and ElevenLabs Scribe V2, for the Convert speech to text and Convert Base64 speech to text actions to fit your transcription needs, such as audio quality, language, and data handling requirements. This parameter is available in Agentforce Builder, Flow, and REST.
products:
  - Cross Cloud
release: "262"
---
# Choose a Transcription Model for Converting Audio to Text

Get more control over how your audio is transcribed. The Transcription Model parameter provides two models, Whisper V3 Turbo and ElevenLabs Scribe V2, for the Convert speech to text and Convert Base64 speech to text actions to fit your transcription needs, such as audio quality, language, and data handling requirements. This parameter is available in Agentforce Builder, Flow, and REST.

**Where:** This change applies to the Convert speech to text and Convert Base64 speech to text actions in Flow Builder, Agentforce Builder, and the REST API.

**How:** In Flow Builder, add a Convert speech to text or Convert Base64 speech to text action to your flow. In the Transcription Model field, select Whisper V3 Turbo or ElevenLabs Scribe V2. If you don't select a model, Whisper V3 Turbo is used by default.