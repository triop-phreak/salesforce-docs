---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 363ea860e7e719b83bc3f8e72e97ac68919480ed37642803b55dc546a2193dcf
title: Customer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-customer.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-customer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfdd99ca2ede911e8336b3b8f52a343a0c3225e0bb4cbdfcd1810216e1d7f067
products:
  - Salesforce Platform
---

# Customer

Represents the customer role of an individual with respect to a particular company or organization.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CustomerStatusType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The status of the customer account.
- **Possible values:**
  - **Active** — Active
  - **Inactive** — Inactive

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Name of this customer.

### PartyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. Represents the individual object related to this customer record.

This is a relationship field.
- **Relationship name:** Party
- **Relationship type:** relationship
- **Refers to:** [Individual](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individual.html)

### TotalLifeTimeValue

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The total revenue amount gained from this customer.

