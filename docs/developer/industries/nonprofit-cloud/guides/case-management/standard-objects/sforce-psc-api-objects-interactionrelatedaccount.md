---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19a4232ea20fb0e04f9c7a6db8ead22235261fd6292e58eb0b22523cb4753d96
title: InteractionRelatedAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/case-management/standard-objects/sforce-psc-api-objects-interactionrelatedaccount.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-psc-api-objects-interactionrelatedaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6f39c62ac162392d078975e30a4151a78aa4752887d089ea24caf31cbbfa392
products:
  - Public Sector
---

# InteractionRelatedAccount

Represents a junction between an interaction and account that's related to that interaction.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The account of a company that's associated with the interaction.

  This field is a relationship field.

- **Relationship Name**: Account
- **Relationship Type**: Lookup
- **Refers To**: Account

### AccountRole

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the role of the account in the interaction.
- **Possible values**:

  - `Audit`
  - `Legal`
  - `Participating`
  - `Primary`

### Comment

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The description about the account that's associated with the interaction.

### InteractionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The interaction associated with the account.

  This field is a relationship field.

- **Relationship Name**: Interaction
- **Relationship Type**: Lookup
- **Refers To**: Interaction

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the account that's related to the interaction.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InteractionRelatedAccountFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [InteractionRelatedAccountHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
