---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28e130b644c6627d73f36d03587ce93cd119efd70d8339c30cd9cae35c379d49
title: LegalEntity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-legalentity.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-legalentity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5354e576273922636d47fa022107818907903834f56dc88e409d90870327dbc4
products:
  - Salesforce Platform
---
# LegalEntity

Represents the way an organization is structured. An organization can be a single legal entity or it can comprise more than one legal entity.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available with Revenue Cloud, Pro Suite, and Starter Suite.
- For Revenue Cloud–specific information about this object, including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-legalentity.html).

## Fields

### CompanyName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the company that this legal entity represents.

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the legal entity.

### EmailTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Relationship name:** EmailTemplate
- **Relationship type:** relationship
- **Refers to:** [EmailTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplate.html)

### LegalEntityAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The address of the company that this legal entity represents. This field is a compound field of type Address and combines these fields: LegalEntityCity, LegalEntityCountry, LegalEntityGeocodeAccuracy, LegalEntityLatitude, LegalEntityLongitude, LegalEntityPostalCode, LegalEntityState, and LegalEntityStreet. For more information, see [Address Compound Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/compound_fields_address.htm).

### LegalEntityCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### LegalEntityCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### LegalEntityCountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### LegalEntityGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### LegalEntityLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### LegalEntityLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### LegalEntityPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### LegalEntityState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### LegalEntityStateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### LegalEntityStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the legal entity.

### ShouldAttachInvoiceDocToEmail

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0
- **Default value:** false

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The status of the legal entity.
- **Possible values:**
  - **Active** — Active
  - **Inactive** — Inactive

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [LegalEntityFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [LegalEntityHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [LegalEntityOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [LegalEntityShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

