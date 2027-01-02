---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fbb03b53cd2de476998c98164be646f5db43ef4d11adf66da2f7e778494934b
title: Territory2AlignmentLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-territory2alignmentlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2alignmentlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1aed244b0374fcdd76444622d380afef14f5b3a587ce150ffeba46dba8c39ede
products:
  - Salesforce Platform
---
# Territory2AlignmentLog

Represents the start and end status of a territory assignment rule run job.

## Version

Introduced in API version 54.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Available if Sales Territories has been enabled.
- Standard and partner users can access this object. If a territory model is in `Active` state, any standard or partner user can view that model, including its territories and assignment rules. For territories in an active model, any standard or partner user can view assigned records and assigned users subject to your Salesforce sharing settings. Users can’t view territory models in other states (such as `Planning` or `Archived`).

## Fields

### EndTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time when the assignment rule run job finished.

### Filter

- **Type:** textarea
- **Properties:** Nillable
- **Description:** Criteria to filter the rule jobs. For example, {RULE_LAST_MOD_DATE_FORM=2021-08-31, RULE_LAST_MOD_DATE_TO=2021-09-15}.

### RunAsId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the Salesforce user who started the assignment rule run job.

This is a relationship field.
- **Relationship name:** RunAs
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### StartTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time when the user started the assignment rule run job.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The status of the assignment rule run job.

### Territory2Id

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the territory for which the assignment rule run was performed. If the assignment rule run was for the territory model, this value is null.

This is a relationship field.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

### Territory2ModelId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the territory model for which the assignment rule run was performed.

This is a relationship field.
- **Relationship name:** Territory2Model
- **Relationship type:** relationship
- **Refers to:** [Territory2Model](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2model.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [Territory2AlignmentLogChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

