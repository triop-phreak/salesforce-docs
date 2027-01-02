---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e1b961b6167d72a3a1b2863c291487ee024cca402813e5378b011e468de8502
title: PendingServiceRouting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-pendingservicerouting.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pendingservicerouting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 215bc57444ede798eeff31fc3d4006d5498170c9fff2d3576cf2b119dfded1bb
products:
  - Salesforce Platform
---
# PendingServiceRouting

Represents the routing details of a work item that’s waiting to be routed or assigned.

## Version

Introduced in API version 40.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled.

## Fields

### AgenticWorkerReferenceObjId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0
- **Relationship name:** AgenticWorkerReferenceObj
- **Relationship type:** polymorphic
- **Refers to:** AgenticCtxtDecorDefinition, [AiAgent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiagent.html)

### BotId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 52.0
- **Description:** The ID of the Enhanced Einstein Bot or AI agent that performed the work. This is a relationship field.

This field is a relationship field.
- **Relationship name:** Bot
- **Relationship type:** relationship
- **Refers to:** [BotDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botdefinition.html)

### BotType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 63.0
- **Description:** Indicates the type of bot. Valid values are:

- Bot. Refers to an Einstein bot.
- ExternalCopilot. Refers to an AI agent with whom your customers can interact.

The default value is Bot.
- **Possible values:**
  - **Bot. Refers to an Einstein bot.** — Bot. Refers to an Einstein bot.
  - **ExternalCopilot. Refers to an AI agent with whom your customers can interact.** — ExternalCopilot. Refers to an AI agent with whom your customers can interact.

### CapacityPercentage

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 42.0
- **Description:** Indicates the amount of work that this work item represents as a percentage. Valid values are from 0 to 100.

Voice calls must have a capacity percentage of `100`. If an agent receives a voice call, the agent won’t receive new work items until the call ends, because at that point the agent’s capacity will have reached 100%.

### CapacityWeight

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 42.0
- **Description:** Indicates the amount of work that this work item represents as a whole number. Voice calls must use the entire capacity weight.

### CustomRequestedDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 41.0
- **Description:** Retains the datetime of this work item’s initial request, so work items are rerouted using the datetime of the initial work request. When left blank, work items are rerouted using the datetime when they’re rerouted.

### DropAdditionalSkillsTimeout

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 46.0
- **Description:** Time to wait before a skill marked as additional is dropped from Omni-Channel routing. The case is then routed to the best-matched agent even if they don’t have all the skills.

If CustomRequestedDateTime is set in the [PendingServiceRouting object](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pendingservicerouting.md), DropAdditionalSkillsTimeout uses CustomRequestedDateTime as the start time. If CustomRequestedDateTime + DropAdditionalSkillsTimeout has already passed, Omni-Channel immediately drops the additional skills after the pending service request is created.

### ExternalBotId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0
- **Description:** The ID of the third-party bot that handles the work item. This is a relationship field.
- **Relationship name:** ExternalBot
- **Relationship type:** relationship
- **Refers to:** ExternalConversationBotDef

### GroupId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 46.0
- **Description:** ID of the Omni-Channel queue.
- **Relationship name:** Group
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### IsConference

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 63.0
- **Default value:** false

### IsInterruptible

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 58.0
- **Description:** Indicates whether a work item consumes interruptible or primary capacity. The default value is false. Available in version 57.0 and later when the Interruptible Capacity feature is enabled.
- **Default value:** false

### IsOverflow

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 53.0
- **Default value:** false

### IsOwnerChangeInitiated

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 46.0
- **Description:** Indicates whether a work item owner change triggered the direct assignment of this work item to the agent. The default value is `false`.
- **Default value:** false

### IsPreferredUserRequired

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 50.0
- **Description:** Indicates whether this work item stays with the preferred user even when the user isn’t available. The default value is `false`.

When a specific agent is required, don’t set `PushTimeout`. These options aren’t supported in this case.
- **Default value:** false

### IsPushAttempted

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether a push has been attempted. `true` if this work item was pushed to an agent at least one time and `false` otherwise.

### IsPushed

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this work item is pushed to an agent.

### IsReadyForRouting

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 42.0
- **Description:** Indicates whether this work item is ready to be routed to an agent. If `true`, you can’t edit this PendingServiceRouting record.
- **Default value:** false

### IsStatusChangeInitiated

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 46.0
- **Description:** Indicates whether a work item status change triggered the direct assignment of this work item to the agent. The default value is `false`.
- **Default value:** false

### IsTransfer

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this work item routing is a transfer request.
- **Default value:** false

### LastDeclinedAgentSession

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Chat session ID of the agent who last declined this work item.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the PendingServiceRouting record.

### PausedCapacityPercentage

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The percentage of capacity that’s consumed when this work item is paused. The paused capacity feature is available with status-based capacity and Enhanced Omni-Channel only.

### PausedCapacityWeight

- **Type:** double
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The amount of capacity that’s consumed when this work item is paused. The paused capacity feature is available with status-based capacity and Enhanced Omni-Channel only.

### PreferredUserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 46.0
- **Description:** ID of the preferred user to handle the work item.
- **Relationship name:** PreferredUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### PushTimeout

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 43.0
- **Description:** The time limit set for an agent to respond to an item before it’s rerouted and the agent’s status is changed accordingly. The time limit is measured in seconds.

Effective API version 57.0, for inbound Voice calls, this field represents the time limit set for an agent to respond to a call before it’s declined. The value must be from 0 through 20. The value is capped at 20, so any number greater than that is treated as 20 seconds. Latency on the part of the telephony provider can result in agents having less than 20 seconds to answer a call before it’s rerouted. When an agent attempts to answer a call within 20 seconds and finds that the call was rerouted, the agent’s status remains unchanged. This scenario applies to these telephony models.

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

When `IsPreferredUserRequired` is set to true, don’t set this option. When a specific agent is required, this option isn’t supported.

### QueueId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the Omni-Channel queue. Due to API changes, `QueueId` is no longer recommended. Use `GroupId` instead.
- **Relationship name:** Queue
- **Relationship type:** relationship
- **Refers to:** Queue

### RoutingModel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 40.0
- **Description:** Type of routing model.
- **Possible values:**
  - **ExternalRouting** — ExternalRouting
  - **LeastActive** — LeastActive
  - **MostAvailable** — MostAvailable

### RoutingPriority

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 42.0
- **Description:** Order in which work items are routed to agents. This field is considered with skills-based routing only. Queue-based routing sets a work item's priority from the routing configuration.

### RoutingType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 42.0
- **Description:** Indicates whether the work item is routed by queue or by skills-based routing.
- **Possible values:**
  - **QueueBased** — QueueBased
  - **SkillsBased** — SkillsBased

### ScheduledRoutingDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 64.0

### SecondaryRoutingPriority

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0
- **Description:** Indicates the secondary routing priority.

### Serial

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Serial number of the PendingServiceRouting record. The serial number is automatically incremented each time the PendingServiceRouting record is modified.

### ServiceChannelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the service channel.
- **Relationship name:** ServiceChannel
- **Relationship type:** relationship
- **Refers to:** [ServiceChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicechannel.html)

### TargetAcceptDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The date and time by when a rep must accept a work item. Influences backlog ordering by prioritizing work items with earlier target acceptance deadlines. The field can be dynamically set using Flow for each work item during the routing process. This allows for flexible prioritization based on case urgency, customer tier, or other business rules.

### TransferRequesterId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The user ID of the rep who reassigned the work using the Reassign action. This field is populated in reassigned AgentWork records only, not the original AgentWork record. This is a relationship field.
- **Relationship name:** TransferRequester
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### WorkItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the work item.
- **Relationship name:** WorkItem
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), ActionableListMember, Activity, ApplicationForm, ApplicationFormProduct, [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), [ChangeRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html), Claim, ClaimCoverage, ClaimRecovery, [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [ContactRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactrequest.html), CustomEntityDataTemplate, [FlowOrchestrationWorkItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestrationworkitem.html), [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [LiveChatTranscript](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechattranscript.html), [MessagingSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingsession.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), PaymentRequest, [PersonTraining](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-persontraining.html), [Problem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problem.html), Referral, [SOSSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sossession.html), [SocialPost](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-socialpost.html), [SwarmMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-swarmmember.html), [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html), [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html)

## Usage

When you use the PendingServiceRouting object for queue-based routing, the object doesn’t invoke triggers before or after insert, or any action (trigger, workflow rule, validation) that could interfere with the creation of the record.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PendingServiceRoutingChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [PendingServiceRoutingOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [PendingServiceRoutingShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

## Limits

You can view the number of Pending Service Routing records that are currently in use in your org, as well as the current hourly use rate. From Setup, enter `Omni-Channel` in the Quick Find box and select **Limits**. The Limits page also displays the current Pending Service Routing record usage percentage and the Pending Service Routing record limits for your org.

