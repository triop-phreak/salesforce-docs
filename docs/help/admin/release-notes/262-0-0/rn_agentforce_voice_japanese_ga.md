---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d9d9fba3848d4a4fc1bcd74c0f7a5720e29ef3e78784a935451d43bafacfd06
title: Deploy Agentforce Voice in Japanese in Your Production Environment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_agentforce_voice_japanese_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_voice_japanese_ga.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b236c1318491997c2b55a377864f3aae97aebe13f49a90d099925b7360d6bc40
description: Deploy Agentforce Voice in Japanese, now generally available for production environments. Set Japanese as your agent's default language and use a verified Japanese voice to serve customers on live calls.
products:
  - Cross Cloud
release: "262"
---
# Deploy Agentforce Voice in Japanese in Your Production Environment

Deploy Agentforce Voice in Japanese, now generally available for production environments. Set Japanese as your agent's default language and use a verified Japanese voice to serve customers on live calls.

Japanese moves from beta to generally available.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Japanese voice settings in the Agentforce Builder canvas appear dimmed and can't be edited. This canvas limitation doesn't affect Japanese voice functionality at runtime. Use Agent Script to configure supported Japanese voice settings. Keyword Boosting terms entered while another language is selected also apply when the agent runs in Japanese.

The Speed, Similarity, and Stability controls aren't yet available for Japanese. Support for these controls is planned for a future release.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions.

**When:** This change is available starting August 7, 2026.

**How:** Set Japanese as the agent's default language and pair the agent with a verified Japanese voice. Use Agent Script to configure the applicable voice settings. For complete steps, see [Create a Voice-Enabled Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_voice.htm&type=5&language=en_US).

This example Agent Script sets Japanese as the default language and configures a Japanese voice with Keyword Boosting terms. The `voice_id` value is for the Azawa persona: a male, natural voice with a composed and conversational Japanese delivery.

```
language:
  default_locale: "ja"

modality voice:
  voice_id: "e5d63b40f254"
  inbound_keywords:
    keywords:
        - "株式会社さくらテクノロジー"
        - "音声認識"
        - "自然言語処理"
        - "カスタマーサポート"
        - "ディープグラム"
        - "Nova-3"
```

#### See Also

- [_Salesforce Help_: Agentforce Voice Considerations](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_considerations.htm&type=5&language=en_US)
- [_Salesforce Help_: Create a Voice-Enabled Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_voice.htm&type=5&language=en_US)