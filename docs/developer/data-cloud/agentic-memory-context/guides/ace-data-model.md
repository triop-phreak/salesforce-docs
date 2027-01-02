---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d201883648822d6db2184f16988097ae2c1ba33b6d28b2f0b5613f25d2e929d5
title: Agent Memory Data Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/guides/ace-data-model.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39d1ffdbe0d30752f967c2e2cc2e05f5a2a5273f088adefb09a6e0bf358e609e
products:
  - Data 360
---
# Agent Memory Data Model

When you register an agent, Agent Memory (formerly Agent Context Engine) stores the agent's conversations, sessions, and memories in standard data model objects (DMOs) in your data space. Use this reference to see which DMOs Agent Memory uses and how they relate, so that you can query the data, build data graphs, and set up access rules. For the fields in each DMO, see its page in the DMO reference.

## DMOs That Agent Memory Uses

| DMO                                                                                                                     | What It Stores                                                                                                          | Joins To                                                                       |
| ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| [Conversation](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-conversationdmo-dmo.html)                              | One conversation between users and an agent. A conversation can span more than one session.                             | Individual, User                                                               |
| [AI Agent Session](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentsessiondmo-dmo.html)                        | One session in a conversation.                                                                                          | Conversation, Individual, User                                                 |
| [AI Agent Session Participant](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentsessionparticipantdmo-dmo.html) | Each user or agent in a session.                                                                                        | AI Agent Session, Conversation, Individual, User                               |
| [AI Agent Interaction Message](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentinteractionmessagedmo-dmo.html) | Each message in a conversation.                                                                                         | Conversation, AI Agent Session, AI Agent Session Participant, Individual, User |
| [AI Agent Interaction Step](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentinteractionstepdmo-dmo.html)       | Each step that the agent takes to respond, such as a tool call.                                                         | Conversation, AI Agent Session, Individual, User                               |
| [AI Agent Message Attachment](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentmessageattachmentdmo-dmo.html)   | Files attached to a message.                                                                                            | AI Agent Interaction Message                                                   |
| [AI Agent Session Attachment](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentsessionattachmentdmo-dmo.html)   | Files attached to a session.                                                                                            | AI Agent Session                                                               |
| [AI Participant Insight](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiparticipantinsightdmo-dmo.html)            | Memories, such as facts and preferences, and conversation summaries. The `InsightType` field shows the kind of insight. | Conversation, Individual, User                                                 |

Agent Memory links each conversation, session, and memory to the person in it through the [Individual](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.html) DMO for customers and the [User](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.html) DMO for employees.



## How the DMOs Relate

These relationships connect the DMOs. One parent record can have many child records.

- A conversation has many sessions, messages, steps, and insights. Each one joins to Conversation through its `ConversationId` field.
- A session has many participants and session attachments. Each one joins to AI Agent Session through its `AiAgentSessionId` field.
- A message has many message attachments. Each one joins to AI Agent Interaction Message through its `MessageId` field.
- An individual or a user has many conversations, sessions, and insights.

AI Participant Insight has no session field, so a memory or summary belongs to a whole conversation, not to one session.

## Unified Individual

If your agent uses Unified Individual as its user profile object, Agent Memory finds all of a person's data by going from Unified Individual through Unified Individual Link to each Individual record. See [Profile Unification](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/set-up-agentic-memory/agentic-memory-profile-unification.md).

## See Also

- [Agent Registration](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/set-up-agentic-memory/agentic-memory-agent-registration.md)
- [Governance and Access Control](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/governance/agentic-memory-governance.md)
- [_Salesforce Developer_: Data Model Objects](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-datamodelobjects.html)
