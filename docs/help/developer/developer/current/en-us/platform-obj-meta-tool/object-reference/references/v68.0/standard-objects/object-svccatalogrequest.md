---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 910fcc70f4c991224fd65cdad352b9c312c30165c146ea9d2a73a586a2dc88ae
title: SvcCatalogRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-svccatalogrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-svccatalogrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f7a57bda13b1be94dc7e633606cce1780cea8525846d35e1752e274a405ea43
products:
  - Salesforce Platform
---
# SvcCatalogRequest

Represents a request made by a user using the Service Catalog. Catalog builders use this object to report on Service Catalog activity.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, get the Service Catalog Access permission set license, Employee Productivity Starter license, or Employee Productivity Plus add-on license.

## Fields

### CatalogItemDescription

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description for the catalog item.

### CatalogItemName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Name of the catalog item.

### CatalogItemVersion

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 58.0
- **Description:** Version for the catalog item.

This is a calculated field.

### ClosedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the request was closed. This field is automatically populated when `IsClosed` is 'true'.

### FlowInterviewGuid

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** Unique GUID associated with the automation that was executed as part of the catalog item.

### IsClosed

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the request has been resolved. This field is automatically checked when `ClosedDate` is populated.

The default value is `false`.
- **Default value:** false

### ItemFlowVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Version for the item flow.

This is a calculated field.

### ItemFlowVersionLookupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** ItemFlowVersionLookup
- **Relationship type:** relationship
- **Refers to:** InteractionDefinitionVersion

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The Service Catalog request number.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The status of the service catalog request.
- **Possible values:**
  - **CompletedExecution** — CompletedExecution — Default
  - **CreatedRequest** — CreatedRequest
  - **StartedExecution** — StartedExecution

### SubmitterId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID for the submitter record.

This is a relationship field.
- **Relationship name:** Submitter
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### SvcCatalogItemDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The catalog item that was used to create this request.

This is a relationship field.
- **Relationship name:** SvcCatalogItemDefinition
- **Relationship type:** relationship
- **Refers to:** [SvcCatalogItemDef](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-svccatalogitemdef.html)

### TargetCustomerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Description:** The customer ID that the request was submitted for. For example, when an agent runs a catalog item for a given contact, the contact is represented by the `TargetCustomerId`.

This is a polymorphic relationship field.
- **Relationship name:** TargetCustomer
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SvcCatalogRequestHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

