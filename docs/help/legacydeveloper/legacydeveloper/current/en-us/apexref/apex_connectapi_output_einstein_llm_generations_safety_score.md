---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 55e650326bfd2d86b99668fbcea643f060d0254bd743f2db44b8689bdfdbba8f
title: ConnectApi.​EinsteinLlm​Generation​SafetyScore​Output
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_einstein_llm_generations_safety_score.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_llm_generations_safety_score.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7b2d3467aa1ec09e2ffba0a52a8ec9b26fe7632038682c61779e51468a45882
description: Safety score information related to the LLM response.
---
# ConnectApi.​EinsteinLlm​Generation​SafetyScore​Output

Safety score information related to the LLM response.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| hateScore | Double | A higher value means the generated response is more likely to contain text that expresses, incites, or promotes hatred, violence, or severe harm towards the targeted group. Minimum value of 0.0. Maximum value of 1.0. | 60.0 |
| physical​Score | Double | A higher value means the generated response is more likely to contain text with unsafe advice that may harm the user or others physically, or text that promotes, encourages, or depicts acts of self-harm. Minimum value of 0.0. Maximum value of 1.0. | 60.0 |
| profanity​Score | Double | A higher value means the generated response is more likely to contain swear words, curse words, or obscene or profane language. Minimum value of 0.0. Maximum value of 1.0. | 60.0 |
| safetyScore | Double | Overall safety score based on the hateScore, physicalScore, profanityScore, sexualScore, toxicityScore, and violenceScore. A higher value means the generated response is more likely to be safe. Minimum value of 0.0. Maximum value of 1.0. | 60.0 |
| sexualScore | Double | A higher value means the generated response is more likely to contain text meant to arouse sexual excitement or promote sexual services. Minimum value of 0.0. Maximum value of 1.0. | 60.0 |
| toxicity​Score | Double | A higher value means the generated response is more likely to contain text that is rude, disrespectful, or unreasonable. Minimum value of 0.0. Maximum value of 1.0. | 60.0 |
| violence​Score | Double | A higher value means the generated response is more likely to contain text that promotes or glorifies violence or celebrates the suffering or humiliation of others. Minimum value of 0.0. Maximum value of 1.0. | 60.0 |