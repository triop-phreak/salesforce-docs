---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03c5b84c9b25912e7c4ea12613e1532e32410e2cef887e2543f5b34af80b92df
title: QuoteRecipientGroupMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-quoterecipientgroupmember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quoterecipientgroupmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9942a41eb5ac7c0fcfaca6b50a64077bc4f747823d9192685ebb25478b57858
products:
  - Salesforce Platform
---
# QuoteRecipientGroupMember

Represents a junction between a quote line item recipient and a quote recipient group.

## Version

Introduced in API version 64.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the quote recipient group member.

### QuoteLineItemRecipientId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The quote line item recipient associated with the quote recipient group.

This field is a relationship field.
- **Relationship name:** QuoteLineItemRecipient
- **Relationship type:** relationship
- **Refers to:** [QuoteLineItemRecipient](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelineitemrecipient.html)

### QuoteRecipientGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The quote line item recipient group associated with the quote recipient group.

This field is a relationship field.
- **Relationship name:** QuoteRecipientGroup
- **Relationship type:** relationship
- **Refers to:** [QuoteRecipientGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quoterecipientgroup.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [QuoteRecipientGroupMemberHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

