---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88623a8f661d36b80fa80dc7a536d752d1be2e90e2747f1d302a38433895d1a9
title: QueueRoutingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-queueroutingconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-queueroutingconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1050a225c4a6641f130b656017d2d5b1a6526a74641aefd98948997b78774555
products:
  - Salesforce Platform
---
# QueueRoutingConfig

Represents the settings that determine how work items are routed to agents.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ServicePresenceStatus components have the suffix `.queueRoutingConfig` and are stored in the `queueRoutingConfigs` folder.

## Version

Introduced in API version 44.0.

## Special Access Rules

This type is available only if Omni-Channel is enabled in your org.

## Fields

### capacityPercentage

- **Type:** double
- **Required:** No
- **Description:** The percentage of an agent’s capacity for work items that’s consumed by a specific type of work item from this service channel. Voice calls must have a capacity percentage of 100. If an agent receives a voice call, the agent won’t receive new work items until the call ends, because at that point the agent’s capacity will have reached 100%.

### capacityType

- **Type:** CapacityType (enumeration of type string)
- **Required:** No
- **Description:** The setting applies for PSRs ([PendingServiceRouting](https://help.salesforce.com/s/articleView?id=service.omnichannel_psr_lifecycle.htm&type=5)) that are created and managed by the system.

- When set to `INHERITED`, the value of the Interruptible check box or value set on the Service Channel applies.
- When set to `INTERRUPTIBLE`, the generated PSR has the `isInterruptible` flag set to true.
- When set to NOT `INTERRUPTIBLE`, the generated PSR has the `isInterruptible` flag set to false.
- When not set, its behavior is equivalent to `INHERITED`.

### capacityWeight

- **Type:** double
- **Required:** No
- **Description:** The amount of an agent’s capacity for work items that’s consumed by a work item from this service channel. For example, if an agent has a capacity of 6, and cases are assigned a capacity weight of 2, an agent can be assigned up to 3 cases before the agent is at capacity and can’t receive new work items. Voice calls must use the entire capacity weight.

### dropAdditionalSkillsTimeout

- **Type:** int
- **Required:** No
- **Description:** The number of seconds to elapse before additional skills are dropped from Omni-Channel routing. In skills-based routing, you can set some skills to **Additional Skill**. After the timeout elapses, a skill marked as **Additional Skill** is dropped from Omni-Channel routing and the case is routed to the best-matched agent, even if the agent doesn’t have all the skills.

If CustomRequestedDateTime is set in the [PendingServiceRouting object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pendingservicerouting.htm), DropAdditionalSkillsTimeout uses CustomRequestedDateTime as the start time. If CustomRequestedDateTime + DropAdditionalSkillsTimeout has already passed, Omni-Channel immediately drops the additional skills after the pending service request is created.

### isAttributeBased

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this routing configuration is used with skills-based routing rules (`true`) or not (`false`).

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label of the presence status.

### pausedCapacityPercentage

- **Type:** double
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** The percentage of a rep’s capacity that’s consumed when this work item is paused. The paused capacity feature is available with status-based capacity and Enhanced Omni-Channel only.

### pausedCapacityWeight

- **Type:** double
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** The amount of a rep’s capacity that’s consumed when this work item is paused. The paused capacity feature is available with status-based capacity and Enhanced Omni-Channel only.

### pushTimeout

- **Type:** int
- **Required:** No
- **Description:** The number of seconds set for push timeout. `0` is returned when push timeout isn’t enabled.

### queueOverflowAssignee

- **Type:** string
- **Required:** No
- **Description:** The ID of the queue that’s set as the Overflow Assignee.

### routingModel

- **Type:** RoutingModel (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The routing type that determines how work items are routed (pushed) to agents.
- **Possible values:**
  - **LEAST_ACTIVE**
  - **MOST_AVAILABLE**
  - **EXTERNAL_ROUTING**

### routingPriority

- **Type:** int
- **Required:** Yes
- **Description:** Required. The priority in which work items from the service channels that are related to this routing configuration are routed to agents. Work items from routing configurations that have lower priority values (for example, 0) are routed to agents first.

### skills

- **Type:** [QueueRoutingConfigSkill[]](#queueroutingconfigskill-type)
- **Required:** No
- **Description:** Default skills associated with the routing configuration. Work is routed using a combination of rules and default skills.

### userOverflowAssignee

- **Type:** string
- **Required:** No
- **Description:** The ID of the user that’s set as the Overflow Assignee.

## QueueRoutingConfigSkill Type

Represents default skills associated with the routing configuration.

### Fields

#### skill

- **Type:** string
- **Required:** No
- **Description:** Skill used to route a work item.

## Declarative Metadata Sample Definition

The following is an example of a QueueRoutingConfig component.

```
<?xml version="1.0" encoding="UTF-8"?>
<QueueRoutingConfig xmlns="http://soap.sforce.com/2006/04/metadata">
  <capacityWeight>1.0</capacityWeight>
  <label>Case Routing</label>
  <pushTimeout>120</pushTimeout> 
  <queueOverflowAssignee>queueOverflow</queueOverflowAssignee>
  <routingModel>LEAST_ACTIVE</routingModel>
  <routingPriority>1</routingPriority>
  <capacityType>INHERITED</capacityType>
  <pausedCapacityWeight>0.25</pausedCapacityWeight>
</QueueRoutingConfig>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>QueueRoutingConfig</name>
    </types>
    <version>44.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

