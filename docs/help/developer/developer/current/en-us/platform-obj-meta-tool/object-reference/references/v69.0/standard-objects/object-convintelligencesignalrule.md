---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80115f58bf5cf7dc5454629036c6939fbf192059d28b27d586dee5d0dccc5659
title: ConvIntelligenceSignalRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-convintelligencesignalrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-convintelligencesignalrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 426f959e4c68b146211918f7cea110522332e095b8efe8fb7e68772c2d3004ae
products:
  - Salesforce Platform
---

# ConvIntelligenceSignalRule

Represents a conversation intelligence signal rule.

## Version

Introduced in API version 56.0.

This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- This type requires an add-on license for Salesforce Voice for Amazon Connect, Salesforce Voice for Partner Telephony with Amazon Connect, Salesforce Voice for Partner Telephony, or Digital Engagement.

## Fields

### ActionType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Required. Action to take based on the conversation intelligence signal detected during a conversation.
- **Possible values:**
  - **AlertSupervisor** — AlertSupervisor — Sends an alert to the supervisor.
  - **AlertSupervisorAndAgent** — AlertSupervisorAndAgent — Sends an alert to the rep and supervisor.
  - **LaunchFlow** — LaunchFlow — Triggers an auto-launched flow. If set, also set `ActionValue`.
  - **LaunchNBA** — LaunchNBA — Recommends the next best action to the rep.

### ActionValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Action to perform based on the `ActionType` specified.

If `ActionType` is set to `LaunchFlow`, this value is the `DeveloperName` of the flow to be launched. For example, EmailAlert.

For all other `ActionType` values, don’t set this parameter.

### ConversationChannelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. ID (`ChannelAddressIdentifier`) of the Messaging channel or name (`InternalName`) of the Voice channel.

This field is a polymorphic relationship field.
- **Relationship name:** ConversationChannel
- **Relationship type:** polymorphic
- **Refers to:** ConversationChannel, [MessagingChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannel.html), [CallCenter](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-callcenter.html)

### Criteria

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. Filter logic applied to the rule conditions (subrules). For example, ((1 AND 2) OR 3). The numbers in the formula are derived from the `ConvIntelligenceSignalSubrule.Order` value plus 1. For example, filter logic (1 AND 2) is calculated by adding the first condition (`Order`=0) with the second condition (`Order`=1).

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** API name of the conversation intelligence signal rule.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Required. Indicates whether the conversation intelligence signal rule is active (`true`) or inactive (`false`). The default value is `false`.

### Label

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Name of the conversation intelligence signal rule.

### ParticipantRole

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** If `Service` is set to KeywordMatch, this value determines whether the rule applies to utterances made by reps, customers, or both roles. Possible values are:

If `Service` is not set to KeywordMatch, don’t set this parameter.
- **Possible values:**
  - **Agent** — Agent
  - **AgentOrCustomer** — AgentOrCustomer
  - **Customer** — Customer

### Service

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Required. Salesforce- or partner-provided intelligence source.

For Salesforce-provided intelligence sources, set this parameter to `KeywordMatch`.

For partner-provided intelligence sources,

If none of the options apply to you, contact your Salesforce representative for the service name.
- **Possible values:**
  - **AmazonConnectContactLens** — AmazonConnectContactLens

