---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b98a124f7bae391a1dc02e0cf2b2d7d879e1ca9118ac524adb0d54a546b702f
title: Territory2Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-territory2model.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d1b1490b2da3c5c7139769cb0938c7df3453f0d1e7ebefd561be3212a6a95b3
products:
  - Salesforce Platform
---
# Territory2Model

Represents a territory model.

## Version

Introduced in API version 30.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Standard and partner users can access this object. If a territory model is in `Active` state, any standard or partner user can view that model, including its territories and assignment rules. For territories in an active model, any standard or partner user can view assigned records and assigned users subject to your Salesforce sharing settings. Users cannot view territory models in other states (such as `Planning` or `Archived`).

## Fields

### ActivatedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date when the territory model was activated.

### DeactivatedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date when the territory model was archived.

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the territory model.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The unique name of the object in the API. This name can contain only underscores and alphanumeric characters and must be unique in your organization. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. The field label in the user interface is `Territory Model Name`.

When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

### IsCloneSource

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 32.0

### IsOppUnassignmentDone

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 53.0
- **Default value:** false

### IsRunningOppTerrAssign

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 33.0

### IsRunningRules

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### IsSharingGroupDeleteDone

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 53.0
- **Default value:** false

### LastOppTerrAssignEndDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 33.0
- **Description:** Read-only. The date when the opportunity territory assignment filter was last run. Used for Filter-Based Opportunity Territory Assignment (Pilot in Spring ’15 / API version 33).

### LastRunRulesEndDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date when the last rules run was completed.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The territory model name. The field label in the user interface is `Label`.

### State

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The state of the territory model. Values are: `Planning`, `Activating`, `Activation Failed`, `Active`, `Archiving`, `Archiving Failed`, `Archived`, `Deleting`, and `Deletion Failed`.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [Territory2ModelChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [Territory2ModelFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [Territory2ModelHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2modelhistory.md)

