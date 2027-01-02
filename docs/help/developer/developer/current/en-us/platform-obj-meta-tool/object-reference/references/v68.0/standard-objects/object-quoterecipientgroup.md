---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9386559b03a5abac17d0352aaab42f00b1e2a6b93c910d3f9b143f86cce0be10
title: QuoteRecipientGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-quoterecipientgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quoterecipientgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78e9b16ac0c991caf232c4dd0dd83bac34837a674a57624592b95fc553968ed6
products:
  - Salesforce Platform
---
# QuoteRecipientGroup

Represents a recipient group for which offers or products with the same configuration are being added. This also includes reusing these groups to add or remove recipients.

## Version

Introduced in API version 64.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActualMemberCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0
- **Description:** The actual number of members in the quote recipient group.

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The description of the quote recipient group.

### ExpectedMemberCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The expected number of members in the quote recipient group.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the quote recipient group.

### QuoteId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 64.0
- **Description:** The ID of a quote recipient group.

This field is a relationship field.
- **Relationship name:** Quote
- **Relationship type:** masterdetail
- **Refers to:** [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html)

### RecipientType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 67.0

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 64.0
- **Description:** Indicates whether the quote recipient group is active.

The default value is `Active`.
- **Possible values:**
  - **Active** — Active (default)
  - **Inactive** — Inactive
- **Default value:** Active

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [QuoteRecipientGroupHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

