---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 185ce391a3d3f001d3518ea74550734cf1bd64b141d7fb0941a931aa16291d5f
title: Participant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-participant.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-participant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69bacfeac71a1ff7a5d74d9368ff5be306a430372ce3dff2aaf076865e597c01
products:
  - Salesforce Platform
---
# Participant

Represents a participant in a ConversationParticipant. An existing or new Participant is referenced each time a new ConversationParticipant is created.

**note:** This object is available for Einstein Conversation Insights customers whose data is stored natively on the Salesforce Platform. If you turned on Einstein Conversation Insights for the first time starting in Spring ’26, this object is available to query and access using Salesforce tools. For existing ECI customers, data migration and access to related Salesforce Platform objects is scheduled to begin in Summer ’26.

## Version

Introduced in API version 51.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### ParticipantAppType

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort
- **Description:** The type of app used by the participant, such as messaging, chatbot, live_message, agent.

### ParticipantRole

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The role of this participant in the conversation, such as System, Agent, Chatbot, EndUser, Supervisor, or Router.

### ParticipantSubject

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The subject of this participant in the conversation.

