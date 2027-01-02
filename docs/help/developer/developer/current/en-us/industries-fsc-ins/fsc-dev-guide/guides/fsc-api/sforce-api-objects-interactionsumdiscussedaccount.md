---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2beea2aa2f92518a80c73db48771612607c6a21faa05e59df8f21d66187b9ec
title: InteractionSumDiscussedAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-interactionsumdiscussedaccount.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-interactionsumdiscussedaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a352213a96bd4164d6812c2f19dea696c4102fd907c3018176c2f39048a299f7
products:
  - Financial Services
---

# InteractionSumDiscussedAccount

Represents information about the companies discussed in an interaction. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Comment

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Notes about the account that’s associated with the interaction summary.

### DiscussedAccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The company or organization mentioned in the interaction summary.

  This is a relationship field.

- **Relationship Name**: DiscussedAccount
- **Relationship Type**: Lookup
- **Refers To**: Account

### InteractionSummaryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The interaction summary associated with the interaction summary account record.

  This is a relationship field.

- **Relationship Name**: InteractionSummary
- **Relationship Type**: Lookup
- **Refers To**: InteractionSummary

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
- **Description**: The name of the interaction summary account.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InteractionSumDiscussedAccountFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [InteractionSumDiscussedAccountHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
