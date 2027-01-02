---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c97c86bb7c0e0d6e69e38e18e68164e26e86ab3a758135b5da3981830e9ceead
title: OmniSupervisorConfigAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-omnisupervisorconfigaction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-omnisupervisorconfigaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0873ac7210e85119f411188fd29e4565ecb2a658e4d31fcde5aebcd138d5089d
products:
  - Salesforce Platform
---
# OmniSupervisorConfigAction

Represents the actions available to the supervisors of a Command Center for Service configuration.

## Version

Introduced in API version 56.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled.
- Only authenticated internal and external users can access this object.

## Fields

### DisplayOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The order in which the action is displayed.

### OmniSupervisorActionType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** An action that a supervisor can perform.
- **Possible values:**
  - **AgentDetails.CustomAction** — AgentDetails.CustomAction
  - **AllAgents.AWSDashboard** — AllAgents.AWSDashboard — All Agents - View Amazon Real-Time Metrics
  - **AllAgents.AssignLearning** — AllAgents.AssignLearning
  - **AllAgents.ChangeQueues** — AllAgents.ChangeQueues
  - **AllAgents.ChangeSkills** — AllAgents.ChangeSkills
  - **AllAgents.CustomAction** — AllAgents.CustomAction
  - **AssignedWork.AWSDashboard** — AssignedWork.AWSDashboard — Assigned Work - View Amazon Real-Time Metrics
  - **AssignedWork.CustomAction** — AssignedWork.CustomAction
  - **AssignedWorkDetails.CustomAction** — AssignedWorkDetails.CustomAction
  - **QueueDetails.CustomAction** — QueueDetails.CustomAction
  - **QueuesBacklog.AWSDashboard** — QueuesBacklog.AWSDashboard — Queues Backlog - View Amazon Real-Time Metrics
  - **QueuesBacklog.CustomAction** — QueuesBacklog.CustomAction
  - **QueuesBacklog.ManageQueues** — QueuesBacklog.ManageQueues — Queues Backlog - Assign Agents to Queues
  - **SkillDetails.CustomAction** — SkillDetails.CustomAction
  - **SkillsBacklog.AWSDashboard** — SkillsBacklog.AWSDashboard — Skills Backlog - View Amazon Real-Time Metrics
  - **SkillsBacklog.CustomAction** — SkillsBacklog.CustomAction

### OmniSupervisorConfigId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** A unique identifier for the Command Center for Service configuration.

This field is a relationship field.
- **Relationship name:** OmniSupervisorConfig
- **Relationship type:** masterdetail
- **Refers to:** [OmniSupervisorConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-omnisupervisorconfig.html)

