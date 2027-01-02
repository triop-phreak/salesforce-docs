---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84bc365bb9e51a88f4412649fabeae3fc84317a576efc8310d3ceb02740acd20
title: IncidentImpactedCustomer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-incidentimpactedcustomer.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incidentimpactedcustomer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41c00230cd3836c0bd24e503657f620a39e8b7cc9bc17e5c659de9695ffd8598
products:
  - Salesforce Platform
---
# IncidentImpactedCustomer

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ConfigurationItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** ConfigurationItem
- **Relationship type:** relationship
- **Refers to:** ConfigurationItem

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Contact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### ImpactedAssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** ImpactedAsset
- **Relationship type:** relationship
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### IncidentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** Incident
- **Relationship type:** masterdetail
- **Refers to:** [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Incident Impacted Customer.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [IncidentImpactedCustomerChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 68.0.

