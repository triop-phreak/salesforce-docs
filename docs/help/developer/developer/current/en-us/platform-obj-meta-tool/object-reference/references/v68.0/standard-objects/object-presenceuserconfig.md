---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f38b4462289653ed872164f7e2af810326c3f159b61c7b93747fdb6754da5dd9
title: PresenceUserConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-presenceuserconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-presenceuserconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69519ca43e10f8928b6818e271c667f71ffe1289982554b419b2bf4591667d63
products:
  - Salesforce Platform
---
# PresenceUserConfig

Represents a configuration that determines a presence user’s settings.

## Version

Introduced in API version 32.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `update()`, `query()`, `retrieve()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled.
- As of Spring ’20 and later, only authenticated internal and external users can access this object.

## Fields

### AcwExtensionDuration

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Description:** The maximum length of time, measured in seconds, an agent can spend on After Conversation Work (ACW) each time they extend the timer. You must set this field if `HasAcwExtensionEnabled` is set to `true`. Specify a value from 10 through 3600.

### AfterConvoWorkMaxTime

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Description:** The maximum length of time, measured in seconds, an agent has to complete After Conversation Work (ACW). You must set this field if `HasAfterConvoWorkTimer` is set to `true`. Specify a value from 10 through 3600.

### Capacity

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The maximum number of work units an agent can be assigned at one time.

### CustomSoundId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Description:** The ID of the static resource for the custom sound selected to play for the PresenceUserConfig object.
- **Relationship name:** CustomSound
- **Relationship type:** relationship
- **Refers to:** [StaticResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-staticresource.html)

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### HasAcwExtensionEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 56.0
- **Description:** If set to `true`, agents can extend their After Conversation Work (ACW) time. Available only if `HasAfterConvoWorkTimer` is set to `true`. If set to `true`, you must also set the `AcwExtensionDuration` and `MaxExtensions` fields. The default value is `true`.

### HasAfterConvoWorkTimer

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 56.0
- **Description:** If set to `true`, After Conversation Work (ACW) time can be configured for the channel. If set to `true`, you must also set the `AfterConvoWorkMaxTime` field. The default value is `false`.

### InterruptibleCapacity

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the presence configuration.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label of the presence configuration.

### MaxExtensions

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 56.0
- **Description:** The maximum number of times an agent can extend their After Work Conversation (ACW) time. Specify a value from 1 through 10. You must set this field if `HasAcwExtensionEnabled` is set to `true`.

### OptionsIsAllowAnyDestinationFlowForTransferEnabled

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 61.0
- **Description:** Indicates that a rep can transfer a message from an enhanced Messaging channel to any flow (`true`) or only the selected flows (`false`).

### OptionsIsAllowAnyDestinationProfileForTransferEnabled

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 61.0
- **Description:** Indicates that a rep can transfer a message from an enhanced Messaging channel to any profile (`true`) or only the selected profiles (`false`).

### OptionsIsAllowAnyDestinationQueueForTransferEnabled

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 61.0
- **Description:** Indicates that a rep can transfer a message from an enhanced Messaging channel to any queue (`true`) or only the selected queues (`false`).

### OptionsIsAutoAcceptEnabled

- **Type:** boolean
- **Properties:** Create, Filter
- **Description:** Indicates whether work items that are routed to agents are automatically accepted (`true`) or not (`false`). Available only if `OptionsIsDeclineEnabled` is set to `false`.

### OptionsIsDeclineEnabled

- **Type:** boolean
- **Properties:** Create, Filter
- **Description:** Indicates whether agents can decline work items that are routed to them (`true`) or not (`false`). Available only if `OptionsIsAutoAcceptEnabled` is set to `false`.

### OptionsIsDeclineReasonEnabled

- **Type:** boolean
- **Properties:** Create, Filter
- **Description:** Indicates whether agents can select a reason for declining work requests (`true`) or not (`false`). This can be selected only if decline reasons are enabled.

### OptionsIsDefault

- **Type:** boolean

### OptionsIsDisconnectSoundEnabled

- **Type:** boolean
- **Properties:** Create, Filter
- **Description:** Indicates whether a sound is played when agents are disconnected from Omni-Channel (`true`) or not (`false`).

### OptionsIsRequestSoundEnabled

- **Type:** boolean
- **Properties:** Create, Filter
- **Description:** Indicates whether a sound plays with incoming work requests (`true`) or not (`false`). Set to `true` by default.

### PresenceStatusOnDeclineId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the presence status that’s automatically assigned to the agent when the agent declines a work item. Available only if `OptionsIsDeclineEnabled` is set to `true`.
- **Relationship name:** PresenceStatusOnDecline
- **Relationship type:** relationship
- **Refers to:** [ServicePresenceStatus](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicepresencestatus.html)

### PresenceStatusOnPushTimeoutId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 36.0
- **Description:** The ID of the presence status that’s automatically assigned to the agent when the agent doesn’t respond to a work item before push timeout occurs.
- **Relationship name:** PresenceStatusOnPushTimeout
- **Relationship type:** relationship
- **Refers to:** [ServicePresenceStatus](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicepresencestatus.html)

### SoundLength

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Description:** The length of time that a sound plays when new work is assigned to an agent.

