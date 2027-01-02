---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bac489c50155df86cfc01246a60c88f1915cb2d8e9791c2ead173bd791a6252
title: Territory2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-territory2.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbde75e9210231526ad26d3387d7c03926d075f4fa55167b786cc0598efab53f
products:
  - Salesforce Platform
---
# Territory2

Represents a sales territory.

## Version

Introduced in API version 30.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Standard and partner users can access this object. If a territory model is in `Active` state, any standard or partner user can view that model, including its territories and assignment rules. For territories in an active model, any standard or partner user can view assigned records and assigned users subject to your Salesforce sharing settings. Users cannot view territory models in other states (such as `Planning` or `Archived`).

## Fields

### AccountAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Represents the default account record access levels for users that are assigned to the territory. Values are:
- **Possible values:**
  - **Read Only** — Read Only
  - **Read/Write** — Read/Write
  - **Owner** — Owner

### CaseAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Represents the default case record access levels for users that are assigned to the territory. Values are:
- **Possible values:**
  - **Private** — Private
  - **Read Only** — Read Only
  - **Read/Write** — Read/Write

### ContactAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Represents the default contact record access levels for users that are assigned to the territory. Values are:
- **Possible values:**
  - **Private** — Private
  - **Read Only** — Read Only
  - **Read/Write** — Read/Write

### Description

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The description of the territory. The field label in the user interface is `Territory Description`.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The unique name of the object in the API. This name can contain only underscores and alphanumeric characters and must be unique in your organization. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. The field label in the user interface is `Territory Name`.

When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

### ForecastUserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 44.0
- **Description:** Unique identifier of a territory’s forecast manager. To select a `ForecastUserId`, select someone in the list of users assigned to the territory.
- **Relationship name:** ForecastUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the territory. The field label in the user interface is `Territory Label`.

### OpportunityAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Represents the default opportunity record access levels for users that are assigned to the territory. Values are:
- **Possible values:**
  - **Private** — Private
  - **Read Only** — Read Only
  - **Read/Write** — Read/Write

### ParentTerritory2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the territory’s parent territory (if any). If the territory has no parent territory, this value is `null`.
- **Relationship name:** ParentTerritory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

### Territory2ModelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the territory model that the territory belongs to.
- **Relationship name:** Territory2Model
- **Relationship type:** relationship
- **Refers to:** [Territory2Model](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2model.html)

### Territory2TypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the territory type that the territory belongs to.
- **Relationship name:** Territory2Type
- **Relationship type:** relationship
- **Refers to:** [Territory2Type](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2type.html)

