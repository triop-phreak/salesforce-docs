---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1807419a3ac097421d69a4c8c3aa3adc3e5059cfe3625cfeb05e0c72c2c160ec
title: InteractionRelatedAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-interactionrelatedaccount.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-interactionrelatedaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2629b74158282b6cdc932339231cd7221dbff24f49276ec863ecdb809b48ba03
products:
  - Financial Services
---

# InteractionRelatedAccount

Represents a junction between an interaction and account that's related to that interaction. This object is available in API version 57.0 and later.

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
- **Description**: The interaction associated with the account.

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

- [InteractionRelatedAccountChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [InteractionRelatedAccountFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [InteractionRelatedAccountHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
