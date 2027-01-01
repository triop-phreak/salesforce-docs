---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdb4d49f5097b17daf2d151da975e04b12f116612a72d8a812b19f3b6778806f
title: Agentforce Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_ai_agents_sa.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ai_agents_sa.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78608d46db2a10b583f8a1ab93e01273ef8f0a54840e74fb0b6e0b8742c14cce
description: Expand the capabilities of Agentforce Service Assistant by adding the Case Feed and Messaging Session and Voice Call records as grounding sources to improve service plan accuracy and relevance. We've also added translation support, allowing service plans to be presented in the service rep's preferred language.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Agentforce Service Assistant

Expand the capabilities of Agentforce Service Assistant by adding the Case Feed and Messaging Session and Voice Call records as grounding sources to improve service plan accuracy and relevance. We've also added translation support, allowing service plans to be presented in the service rep's preferred language.

- **[Draft Service Plans in Service Rep's Preferred Language](https://help.salesforce.com/s/articleView?id=release-notes.rn_sp_translation.htm&release=260&type=5)**  
    Have service reps work Cases faster using service plans that are translated into their preferred language. When service reps draft a service plan, the plan is generated in your company’s preferred language. Additionally, when have Real-Time Translations enabled, the service plan is then translated into the service rep's preferred language.
- **[Use Case Feed as the Latest Grounding Source to Strengthen Service Plans](https://help.salesforce.com/s/articleView?id=release-notes.rn_sp_case_feed_grounding.htm&release=260&type=5)**  
    Adding Case Feed data to Service Assistant improves the accuracy and relevance of Service Plans. This richer, more contextual case activity enables the assistant to deliver more informed, relevant recommendations.
- **[Add More Context to Service Plans with Messaging Session and Voice Call Record Grounding](https://help.salesforce.com/s/articleView?id=release-notes.rn_sp_mvg.htm&release=260&type=5)**  
    Enhance the accuracy and details of service plans by grounding Service Assistant in Messaging Session and Voice Call records. When these records are attached to a case, Service Assistant analyzes the transcripts to create a case summary that summarizes what took place in the conversation and drafts a service plan that continues from where the conversation ended. The grounding process boosts rep productivity by ensuring the service plan continues exactly from where the prior interaction left off and avoids repeating steps and manual context gathering.
- **[Draft Comprehensive Service Plans with Expanded Data Access](https://help.salesforce.com/s/articleView?id=release-notes.rn_sp_data_access.htm&release=260&type=5)**  
    Service Assistant now drafts all service plans based on the permissions of the ServicePlanner User (the digital agent), rather than the individual service rep. This ensures that every service plan contains the most detailed information, regardless of an individual rep's field-level access or sharing rules.