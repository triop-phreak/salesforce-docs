---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 426a941d26d9a8836538bd64f857496772f055318ba8ac91597bb6cfb4d07676
title: Synthesize Speech with the Text To Speech Action (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_synthesize_text_to_speech.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_synthesize_text_to_speech.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d48444a82c9ba7352ccbcd47ea74493ec356fe1d5f2d64f8eff6a5a0555fd483
description: You can now transform plain text to Base64-encoded audio string for alerts, accessibility features, guided experiences, and voice-enabled automation using the Text To Speech flow action. The action supports text input of up to 500 characters and generates spoken audio that can be used in downstream flow logic or custom playback scenarios. By using this action, you can generate speech directly within automations without configuring or managing external services. The action now supports outputting the generated audio as a file by using the new fileOutput parameter. This action is available in REST, Flow, and Apex.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Synthesize Speech with the Text To Speech Action (Beta)

You can now transform plain text to Base64-encoded audio string for alerts, accessibility features, guided experiences, and voice-enabled automation using the Text To Speech flow action. The action supports text input of up to 500 characters and generates spoken audio that can be used in downstream flow logic or custom playback scenarios. By using this action, you can generate speech directly within automations without configuring or managing external services. The action now supports outputting the generated audio as a file by using the new fileOutput parameter. This action is available in REST, Flow, and Apex.

**Where:** The Convert Text To Speech action is available in Flow Builder and can be added to autolaunched, record-triggered, and event-triggered flows.

**How:** In Flow Builder, add an Action element to your flow. In the Action field, search for convert text to speech, select the action, and provide the required input values such as input text, voice speed, voice stability, and voice ID. To generate the output as a file, set the fileOutput parameter to true.