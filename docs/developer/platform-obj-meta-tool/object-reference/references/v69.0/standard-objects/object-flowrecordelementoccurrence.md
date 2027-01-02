---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ae851a30069031890e2f2352d22b37ec1824c130f9796fed520619300618d88
title: FlowRecordElementOccurrence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-flowrecordelementoccurrence.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecordelementoccurrence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3cafc84abd3fda84e6c0b9027b6f715b6da2881e72511b4f8d4455c5ee33da08
products:
  - Salesforce Platform
---
# FlowRecordElementOccurrence

Represents the execution metrics for a single element within a flow version.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### DataSpaceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### Entries

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of times the element was initiated in all flow interviews after the flow version was executed.

### Errors

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of errors for the element in all flow interviews after the flow version was executed.

### Exits

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of times the element was executed to completion in all flow interviews after the flow version was executed.

### FlowRecordElementId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the flow element.

This field is a relationship field.
- **Relationship name:** FlowRecordElement
- **Relationship type:** relationship
- **Refers to:** [FlowRecordElement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecordelement.html)

### FlowRecordId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the flow.

This field is a relationship field.
- **Relationship name:** FlowRecord
- **Relationship type:** relationship
- **Refers to:** [FlowRecord](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecord.html)

### FlowRecordVersionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the flow version.

This field is a relationship field.
- **Relationship name:** FlowRecordVersion
- **Relationship type:** relationship
- **Refers to:** [FlowRecordVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecordversion.html)

### FlowRecordVersionOccurrenceId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the flow occurrence.

This field is a relationship field.
- **Relationship name:** FlowRecordVersionOccurrence
- **Relationship type:** masterdetail
- **Refers to:** [FlowRecordVersionOccurrence](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecordversionoccurrence.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The API name of the flow element.

### Paused

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### Retrying

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### Stopped

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of times execution of the element was stopped in all flow interviews after the flow version was executed.

### TotalDuration

- **Type:** long
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total time in milliseconds spent executing the element in all flow interviews.

### Waiting

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FlowRecordElementOccurrenceChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [FlowRecordElementOccurrenceFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [FlowRecordElementOccurrenceHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [FlowRecordElementOccurrenceOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [FlowRecordElementOccurrenceShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

