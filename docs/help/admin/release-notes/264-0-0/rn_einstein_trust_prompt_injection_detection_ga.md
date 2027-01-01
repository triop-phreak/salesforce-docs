---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78ec459b85f99be0e70677af1e18c2fe4c75a8025f4095f04ac85fe39ae1d72d
title: Strengthen Your Security Through Prompt Injection Detection (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_einstein_trust_prompt_injection_detection_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_trust_prompt_injection_detection_ga.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6bfdcd01abb9927b66a8822cc7543b4ab28618a3b1415991d8435dfd2fb6d09
description: Protect your agents from prompt injection attacks with prompt injection detection (PID) in Agentforce. Part of a multi-layered security approach, PID is powered by a machine learning model that operates at the LLM Gateway layer to inspect the prompt content and flag prompt injection threats. Turn on PID to score prompt injection risks, log an audit trail with Data 360 data model objects (DMOs), and enhance security across all Agentforce features.
products:
  - Cross Cloud
release: "264"
---
# Strengthen Your Security Through Prompt Injection Detection (Generally Available)

Protect your agents from prompt injection attacks with prompt injection detection (PID) in Agentforce. Part of a multi-layered security approach, PID is powered by a machine learning model that operates at the LLM Gateway layer to inspect the prompt content and flag prompt injection threats. Turn on PID to score prompt injection risks, log an audit trail with Data 360 data model objects (DMOs), and enhance security across all Agentforce features.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with an Einstein for Sales, Einstein for Platform, or Einstein for Service add-on.

**When:** PID is generally available on a rolling basis in Salesforce orgs upgraded to Winter ‘27 starting the week of December 7, 2026.

**Who:** Only Salesforce admins or users with View Setup and Customize Application permissions can enable this feature.

**How:** From **Einstein Trust Layer Setup**, in the **Safety & Security** tab, turn on prompt injection detection.

#### See Also

- [_Salesforce Help_: Turn On Prompt Injection Detection for Prompts](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_configure_prompt_injection_detection.htm&language=en_US)
- [_Salesforce Help_: Prompt Injection Detection and Defense in Agentforce](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_prompt_injection_detection.htm&language=en_US)
- [_Salesforce Help_: Best Practices for Prompt Injection Defense](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_prompt_injection_detection_best_practices.htm&language=en_US)
- [_Agentforce Developer Guide_: Tune Agentforce Safety Classifications](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-safety-protections.html)