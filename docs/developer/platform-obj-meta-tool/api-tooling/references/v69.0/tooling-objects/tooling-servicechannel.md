---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cf9fda16e9bd6c8df7a6c590619d442e45756dc5ce161afe6155c40d43ef851
title: ServiceChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-servicechannel.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-servicechannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b72d146b3c7e863cc490eb75a4d1c30d8cedbc768cab86d1b22b100d833b9ac8
products:
  - Salesforce Platform
---

# ServiceChannel

Represents a channel for work items that are received from your customers.

## Version

Introduced in API version 65.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- Available only if Omni-Channel is enabled in your org.

## Fields

### AcwExtensionDuration

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The maximum length of time, measured in seconds, an agent can spend on After Conversation Work (ACW) each time they extend the timer. You must set this field if` HasAcwExtensionEnabled` is set to `true`. Specify a value from 10 through 3600. Available only for service channels of type Messaging or Voice.

### AfterConvoWorkMaxTime

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The maximum length of time, measured in seconds, an agent has to complete ACW. You must set this field if `HasAfterConvoWorkTimer` is set to `true`. Specify a value from 10 through 3600. Available only for service channels of type Messaging or Voice.

### CapacityModel

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The method that determines when an agent's capacity for a work item is released. With the Status-Based capacity routing model, work remains assigned and applied to an agent’s capacity until the work is completed or reassigned to a different agent. In contrast, the tab-based capacity model releases an agent’s capacity when a work tab is closed in the service console.
- **Possible values:**
  - **TabBased** — Tab-based
  - **StatusBased** — Status-based

### CustomSoundId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Relationship name:** CustomSound
- **Relationship type:** relationship
- **Refers to:** [StaticResource](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-staticresource.html)

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API.

### DoesCheckCapOnOwnerChange

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0
- **Description:** Indicates whether the override the capacity check is set to on (`true`) or not (`false`). In Status-Based capacity routing model, when work is reassigned to an agent, you can choose to override the capacity check and keep the work assigned to a specific agent.

The default value is `false`.
- **Default value:** false

### DoesCheckCapOnStatusChange

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0
- **Description:** Indicates whether the override the capacity check is set to on (`true`) or not (`false`). In the Status-Based capacity routing model, when work is reopened, you can choose to override the capacity check and keep the work assigned to a specific agent.

The default value is `false`.
- **Default value:** false

### DoesMinimizeWidgetOnAccept

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 48.0
- **Description:** Indicates whether the Omni-Channel widget automatically minimizes when an agent accepts work (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### DoesOverridePresenceAudio

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 55.0
- **Default value:** false

### HasAcwExtensionEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0
- **Description:** Indicates whether agents can extend their ACW (`true`) or not (`false`). Available only if `HasAfterConvoWorkTimer` is set to `true`. If set to `true`, you must also set the `AcwExtensionDuration` and `MaxExtensions` fields. Available only for service channels of type Messaging or Voice.

The default value is `false`.
- **Default value:** false

### HasAfterConvoWorkTimer

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0
- **Description:** Indicates whether ACW time can be configured for the channel (`true`) or not (`false`). If set to `true`, you must also set the `AfterConvoWorkMaxTime` field. Available only for service channels of type Messaging or Voice.

The default value is `false`.
- **Default value:** false

### HasAutoAcceptEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 55.0
- **Description:** Indicates whether work items in a service channel open automatically in the agent’s workspace so that the agent doesn’t have to manually accept them (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### InteractionComponentId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 33.0

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language for the service channel.
- **Possible values:**
  - **en_US** — English
  - **de** — German
  - **es** — Spanish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **sv** — Swedish
  - **ko** — Korean
  - **zh_TW** — Chinese (Traditional)
  - **zh_CN** — Chinese (Simplified)
  - **pt_BR** — Portuguese (Brazil)
  - **nl_NL** — Dutch
  - **da** — Danish
  - **th** — Thai
  - **fi** — Finnish
  - **ru** — Russian
  - **es_MX** — Spanish (Mexico)
  - **no** — Norwegian

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for the service channel.

### MaxExtensions

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The maximum number of times an agent can extend their ACW time. Specify a value from 1 through 10. You must set this field if `hasAcwExtensionEnabled` is set to `true`. Available only for service channels of type Messaging or Voice.
- **Possible values:**
  - **1** — 1
  - **2** — 2
  - **3** — 3
  - **4** — 4
  - **5** — 5
  - **6** — 6
  - **7** — 7
  - **8** — 8
  - **9** — 9
  - **10** — 10

### RelatedEntity

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 33.0
- **Description:** The type of object that’s associated with this service channel. This field is unique within your organization.

### RoutingConfigurationId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Relationship name:** RoutingConfiguration
- **Relationship type:** relationship
- **Refers to:** [QueueRoutingConfig](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-queueroutingconfig.html)

### SecRoutingPriorityField

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### SoundLength

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0

### StatusField

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

