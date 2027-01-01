---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 830a907e0f51f0f35d15f0f1e20b0e1379472f831ec8dbc9dfee8923f3add5a2
title: Agentforce Coworker Data in Data 360
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker/agentforce-coworker-monitor/agentforce-coworker-data.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ee3304fffb0b0988154be0b6e9e13960c45127313ac8394577cbf68c6804539
products:
  - Agentforce
---
# Agentforce Coworker Data in Data 360

Agentforce Coworker stores data in Data 360 as data model objects (DMOs) in two groups: LLM request data and agent session data. Learn which DMOs are populated for Agentforce Coworker.

| REQUIRED EDITIONS |                                                  |
| :---------------- | :----------------------------------------------- |
| Available in:     | Enterprise, Unlimited, and Agentforce 1 Editions |

## LLM Request Data: Einstein Audit and Feedback DMOs

The Einstein Audit and Feedback DMOs show what the large language model (LLM) responded. They store each request that Agentforce Coworker sends to the LLM, the response, token counts, Einstein Trust Layer masking and toxicity results, and user feedback. Each record is scoped to a single LLM request. In these DMOs, Agentforce Coworker records have the feature value `Agentforce Coworker`. Response review depends on [Einstein Audit and Feedback Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback.htm&type=5) being turned on.

All Einstein Audit and Feedback DMOs are populated for Agentforce Coworker.

| DMO                      | Contains                                                                                     |
| :----------------------- | :------------------------------------------------------------------------------------------- |
| GenAIGatewayRequest      | The LLM request, including the model, provider, tokens, feature, and timestamp               |
| GenAIGatewayResponse     | The LLM response                                                                             |
| GenAIGeneration          | The generated response text. When data masking is on, the masked response text isn't stored. |
| GenAIGatewayRequestTag   | Key-value tags on the request                                                                |
| GenAIGtwyRequestMetadata | Tool-call metadata                                                                           |
| GenAIFeedback            | Thumbs-up and thumbs-down feedback. Copy events aren't recorded as feedback.                 |
| GenAIFeedbackDetail      | Free-text feedback                                                                           |

For details on these DMOs and how to turn on data collection, see [Einstein Audit and Feedback Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback.htm&type=5).

## Agent Session Data: Agentforce Session Tracing DMOs

The Agentforce Session Tracing DMOs show how the agent ran. They group sessions, participants, turn-by-turn interactions, reasoning steps, and messages under one session ID.

Not all Agentforce Session Tracing DMOs are fully populated for Agentforce Coworker.

| DMO                                    | Contains                                                        | Status for Agentforce Coworker                                                                                              |
| :------------------------------------- | :-------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------- |
| ssot\_\_AiAgentSession\_\_dlm          | The session container and IDs for one chat, from start to close | Populated                                                                                                                    |
| ssot\_\_AiAgentInteractionMessage\_\_dlm | User and agent message text                                     | Populated                                                                                                                    |
| AiAgentGenerativeAiUsage\_std\_\_dlm   | Token and generation usage                                      | Populated                                                                                                                    |
| ssot\_\_AiAgentSessionParticipant\_\_dlm | The session participants                                        | Partially populated. User IDs are populated. Agent IDs aren't (no Agent ID field). Use "ssot\_\_AiAgentApiName\_\_c" = 'SearchAgent' |
| ssot\_\_AiAgentInteraction\_\_dlm      | The turns in a session                                          | Populated, with gaps on some columns                                                                                         |
| ssot\_\_AiAgentInteractionStep\_\_dlm  | Reasoning steps, tool calls, durations, and action logs         | Populated. All tool calls, skill runs, enterprise searches, and agent hand-offs are logged as steps.                         |

For field-level details, see [Generative AI Session Trace Data Model](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_data_model.htm&type=5) and [About Agentforce Session Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_about.htm&type=5).

## Skill Runs and Agent Hand-Offs in Session Tracing Data

[Create skills](https://help.salesforce.com/s/articleView?id=ai.skill_builder_create_coworker.htm&type=5) in Agentforce Coworker to reuse workflows for recurring tasks. Then use Data 360 to track skill usage and agent delegation of those skills. Agentforce Coworker appears as the Search Agent in Employee Agent Analytics, which shows its success rate and action usage. The actions are use_skill, enterprise_search, and delegate_to_agent.

Agentforce Coworker logs these steps in the AiAgentInteractionStep DMO.

| Step                | What it records                                                                                                        |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------- |
| `use_skill`         | Each skill run. Includes the skill's developer name, label, description, record ID, and the full skill text as it ran. |
| `enterprise_search` | Each enterprise search that Agentforce Coworker runs.                                                                  |
| `delegate_to_agent` | Each hand-off to another agent. Includes the target agent and the exact query that Agentforce Coworker passed to it.   |

The delegated agent logs its own session. In that session, you can see which topic and actions the agent used and what it returned.

To query these steps, see [Query Agentforce Coworker Usage and Adoption Data in Data 360](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-query-usage-data.html).

### Limits of Skill and Hand-Off Data

* The Employee Agent Analytics dashboards show `use_skill`, not which skill ran. The skill name is in the step's input and output text, so use the query for skill-level detail.  
* The Agentforce Coworker session isn't linked to the delegated agent's session. Match them by timestamp and by the delegated query.  
* This data covers skill runs. It doesn't cover skill definitions or who a skill is shared with.  
