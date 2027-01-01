---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c4148c41bdadfd6f9f1bccccf1e2380060c48a4c1eead31516efc6a281ccb7d
title: Experience Hands-Free Field Execution in Consumer Goods Cloud Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_retail_speech_to_text_cg_mobile_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_retail_speech_to_text_cg_mobile_app.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fbb78049c61a53399f91e6a3abd283e84891e8bcc199476d0d64b919ad8f732
description: Give your sales reps a hands-free experience with voice-activated notes, powered by speech-to-text integration, even when they’re offline. Additionally, they can use their voice to capture survey data or update orders in the app using speech-to-text and prompt template APIs when they’re online.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Experience Hands-Free Field Execution in Consumer Goods Cloud Mobile App

Give your sales reps a hands-free experience with voice-activated notes, powered by speech-to-text integration, even when they’re offline. Additionally, they can use their voice to capture survey data or update orders in the app using speech-to-text and prompt template APIs when they’re online.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, Einstein 1, and Agentforce 1 editions with Consumer Goods Cloud Retail Execution.

**How:** Customizers configure these new methods in the business logic layer:

- `launchSpeechToTextAsync` - Integrates the speech-to-text interface in the Consumer Goods Cloud mobile app.
- `executePromptTemplateAsync` - Calls the prompt template service to generate prompt text.

#### See Also

- [Salesforce Help: Accelerated Hands-Free Field Execution With Speech-to-Text Integration](https://help.salesforce.com/s/articleView?id=ind.cg_concept_speech_to_text_parent.htm&language=en_US)