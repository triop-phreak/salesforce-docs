---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5bad528327bcd5cc41b24c6ffa7b9d57ca5a99475dc0cf682601b808c471ffa
title: Translate Dynamic Plans into Service Reps' Preferred Languages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_translate.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_translate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4740b31272aea14c125792b9f878802cea221840a4bb496845d03a76b4f2faeb
description: Service Assistant for Case, Messaging, and Voice now translates dynamic service plans into each service rep's preferred language. When a plan starts, Service Assistant translates the entire plan workflow, including the plan steps, chat responses, actions, and the UI components and labels. Previously, dynamic plans for Service Assistant for Case, Messaging, and Voice supported only English.
products:
  - Cross Cloud
release: "264"
---
# Translate Dynamic Plans into Service Reps' Preferred Languages

Service Assistant for Case, Messaging, and Voice now translates dynamic service plans into each service rep's preferred language. When a plan starts, Service Assistant translates the entire plan workflow, including the plan steps, chat responses, actions, and the UI components and labels. Previously, dynamic plans for Service Assistant for Case, Messaging, and Voice supported only English.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions, and in Agentforce for Service and Agentforce 1 editions. The Service Planner Add-on and Adaptive Experience Add-on licenses are required.

**Feature Support:** This change applies to dynamic service plans for Service Assistant for Case, Messaging, and Voice. Translation is supported only for agents in the new Agentforce Builder, whether you migrate an agent from the legacy builder or create a new agent from the template in the new builder.

**When:** This change is available starting December 2, 2026.

**Who:** To see service plans in their preferred language, service reps need the Service Planner User permission set.

**How:** Open your agent in the new Agentforce Builder and go to the language settings section. Set the default agent language, and then add each language that you want available for translation to the allowed list. Service Assistant translates a plan when the rep's language is on the allowed list or matches the default agent language. Otherwise, it shows the plan in the default agent language. If a rep switches languages or a new rep joins an active case, messaging session, or voice call, Service Assistant switches to the new users set language when it's on the allowed list.

![Translated dynamic service plan](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_dp_translation.png)

#### See Also

- [_Salesforce Help:_ Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&language=en_US)
- [_Salesforce Help:_ Set Up Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation_setup.htm&language=en_US)
- [_Salesforce Help:_ Agentforce Language Support](https://help.salesforce.com/s/articleView?id=ai.agent_language_support&type=5&language=en_US)
- [_Salesforce Help:_ Update Language Settings](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone&type=5&language=en_US)
- [_Salesforce Help:_ Service Assistant Agent Migration FAQ](https://help.salesforce.com/s/articleView?id=service.sp_faq_nga.htm&language=en_US)