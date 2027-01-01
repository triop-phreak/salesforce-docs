---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3478df179290c1365d6b810eda717d85fd8ee43a806c39faa1617ab1cd900959
title: Track Voice Latency and Speech Metrics in Session Trace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_observability_voice_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_observability_voice_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 822ec48be234ec556c3931109ab91e677c5fd598121c7ec6eca9640e52fadc8d
description: Spot long Agentforce Voice silences and inspect speech-to-text and text-to-speech timing in Session Trace, including word-level automatic speech recognition (ASR) confidence. A clock icon flags abnormal agent silence.
products:
  - Cross Cloud
release: "264"
---
# Track Voice Latency and Speech Metrics in Session Trace

Spot long Agentforce Voice silences and inspect speech-to-text and text-to-speech timing in Session Trace, including word-level automatic speech recognition (ASR) confidence. A clock icon flags abnormal agent silence.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Salesforce Foundations or Agentforce 1 Edition. Agent Optimization and Agent Analytics must be enabled.

**When:** This change is available in Salesforce orgs upgraded to Winter ’27 starting the week of October 12, 2026. Go to [trust.salesforce.com](http://trust.salesforce.com) for exact dates.

**Who:** To use Agent Observability, users need the Access Agentforce Optimization and Data Cloud User permission sets. To view Agent Analytics dashboards, users also need the CRM Analytics User or Einstein Analytics Plus permission set.

**How:** Open a Voice session. A clock icon marks long agent silence. Low-confidence words in the transcript are highlighted so you can review possible speech-to-text errors. On the **Trace** tab, review Speech to Text and Text to Speech processing metrics, including word-level ASR confidence scores.

![Voice session Trace tab showing Speech-to-Text and Text-to-Speech steps, a clock icon on a long agent silence, and a highlighted low-confidence transcript word](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_agentforce_observability_voice_metrics.png)

#### See Also

- [_Salesforce Help_: Review Sessions and Intents](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_use.htm&language=en_US)