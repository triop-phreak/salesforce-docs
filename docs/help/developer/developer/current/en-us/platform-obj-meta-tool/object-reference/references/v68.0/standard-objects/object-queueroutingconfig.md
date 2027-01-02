---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 760744b41d833c0f8ed392983116d639d75fc11a189aebe7d8257fb8405cf19b
title: QueueRoutingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-queueroutingconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-queueroutingconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0be896561e6f395aa7bbd7f4bbe6a1b91090c01a5cbf699fd57b43dcf5c403f
products:
  - Salesforce Platform
---
# QueueRoutingConfig

Represents the settings that determine how work items are routed to agents.

## Version

Introduced in API version 32.0.

## Supported Calls

`create()`, `delete()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled.
- As of Spring ’20 and later, only authenticated internal and external users can access this object.

## Fields

### CapacityPercentage

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 33.0
- **Description:** The percentage of an agent’s capacity for work items that’s consumed by a specific type of work item from this service channel.

Voice calls must have a capacity percentage of `100`. If an agent receives a voice call, the agent won’t receive new work items until the call ends, because at that point the agent’s capacity will have reached 100%.

### CapacityWeight

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 33.0
- **Description:** The amount of an agent’s capacity for work items that’s consumed by a work item from this service channel.

For example, if an agent has a capacity of `6`, and cases are assigned a capacity weight of `2`, an agent can be assigned up to 3 cases before the agent is at capacity and can’t receive new work items. Voice calls must use the entire capacity weight.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### DropAdditionalSkillsTimeout

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 46.0
- **Description:** The number of seconds to wait before a skill marked as **Additional Skill** is dropped from Omni-Channel routing. The case is then routed to the best-matched agent even if they don’t have all the skills.

### IsAttributeBased

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 45.0
- **Description:** Indicates whether this routing is attribute-based.
- **Default value:** false

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the presence status.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label of the presence status.

### OverflowAssigneeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 39.0
- **Description:** The ID of the user or queue that’s set as the Overflow Assignee.
- **Relationship name:** OverflowAssignee
- **Relationship type:** polymorphic
- **Refers to:** Queue, [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### PausedCapacityPercentage

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** The percentage of an agent’s capacity for work items that’s consumed by a paused work item from this service channel. The paused capacity feature is available with status-based capacity and Enhanced Omni-Channel only.

### PausedCapacityWeight

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** The amount of an agent’s capacity for work items that’s consumed by a paused work item from this service channel. The paused capacity feature is available with status-based capacity and Enhanced Omni-Channel only.

### PushTimeout

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 36.0
- **Description:** The number of seconds set for push timeout. **0** is returned when push timeout isn’t enabled.

### RoutingModel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The routing type that determines how work items are routed (pushed) to agents. Possible values are `Least Active` and `Most Available`.

### RoutingPriority

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The priority in which work items from the service channels that are related to this routing configuration are routed to agents. Work items from routing configurations that have lower priority values (for example, `0`) are routed to agents first.

