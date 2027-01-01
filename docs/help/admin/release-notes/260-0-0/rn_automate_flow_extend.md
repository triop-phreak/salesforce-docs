---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75d14bacfe6bdd68b5aaa309354bd21dd9783f98e0628229aca6aceb4d0b887c
title: Flow Extensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_extend.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_extend.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4eaadd34847a95614ad44826fc971f43a3b4d16b6eaed42b0be059a4d6d666f8
description: Navigate to screen flows or autolaunched flows in Lightning Experience from custom Aura and Lightning web components.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Flow Extensions

Navigate to screen flows or autolaunched flows in Lightning Experience from custom Aura and Lightning web components.

- **[Transcribe Spoken Audio with the Convert Base64 Speech To Text action](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_transcribe_spoken_audio_convert_base64_stt.htm&release=260&type=5)**  
    You can now capture spoken audio from a microphone and convert it to text for hands-free updates, faster data capture, and voice-enabled automation using the Convert Base64 Speech To Text flow action. The action processes Base64-encoded audio content and returns transcription output for use in downstream flow logic.
- **[Synthesize Speech with the Text To Speech Action (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_synthesize_text_to_speech.htm&release=260&type=5)**  
    You can now transform plain text to Base64-encoded audio string for alerts, accessibility features, guided experiences, and voice-enabled automation using the Text To Speech flow action. The action supports text input of up to 500 characters and generates spoken audio that can be used in downstream flow logic or custom playback scenarios. By using this action, you can generate speech directly within automations without configuring or managing external services. The action now supports outputting the generated audio as a file by using the new fileOutput parameter. This action is available in REST, Flow, and Apex.
- **[Convert Speech to Text in Flow with the Speech To Text Action](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_speech_to_text.htm&release=260&type=5)**  
    Use the Convert Speech to Text flow action to transcribe audio files and make the resulting text available within a flow. This action converts supported audio files into a transcript that can be referenced by downstream flow elements, such as record updates or decision logic, helping incorporate spoken information into automated processes.
- **[Navigate to Flows in Lightning Experience from Custom Lightning Components](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_extend_standard_flow_pageReference_type.htm&release=260&type=5)**  
    You can now navigate to a screen flow or autolaunched flow in Lightning Experience from a custom Aura or Lightning web component. Your Lightning component developer uses the Aura `lightning:navigation` component or the `lightning/navigation` Lightning web component to navigate to the new Standard Flow PageReference type or generate a URL from the PageReference type.