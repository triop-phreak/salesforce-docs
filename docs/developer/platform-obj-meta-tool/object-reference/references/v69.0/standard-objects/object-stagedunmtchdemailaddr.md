---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b738aa90327f05d63dc74a898fe0a6e5a49e0062dff688443257b5ea1ca3a869
title: StagedUnmtchdEmailAddr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-stagedunmtchdemailaddr.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-stagedunmtchdemailaddr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b019d6e1a35167e4f0767190ce47cfe562ce5a59937919d7616c9c45f063520c
products:
  - Salesforce Platform
---
# StagedUnmtchdEmailAddr

Represents data about an email address identified by Einstein Activity Capture that doesn’t match to an existing user, contact, or lead record. These addresses are only stored temporarily. Related to StagedUnmtchdEmailAddrRela, which represents data about the email message or calendar event activity associated with an unmatched email.

These addresses are only stored temporarily. An unmatched email address is automatically deleted from StagedUnmtchdEmailAddr if it converts into a contact record. To convert, a user saves it from their Suggested Contacts list or the address crosses a threshold in the automatic contact creation setting. An unmatched email address is also deleted after 30 days from the initial appearance without subsequent activity.

## Version

Introduced in API version 65.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`

## Special Access Rules
- This object is available with Einstein Activity Capture when Sync Email as Salesforce Activity is turned on. If you turn on Einstein Activity Capture in Summer ’25 or later, Sync Email as Salesforce Activity is enabled by default.

## Fields

### CreatedContactOrLeadId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID for the contact or lead record created from a suggestion. Read only.

This field is a polymorphic relationship field.
- **Relationship name:** CreatedContactOrLead
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### EmailAddress

- **Type:** email
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The email address of the suggested contact. This address doesn’t match any existing user, contact, or lead. (Read only.)

### FirstName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** First name of the suggested contact.

### IgnoreSuggestionEndDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** If a user dismisses a suggestion, it isn't suggested again until this date.

### LastInteractionDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The date the user last interacted with the unmatched email address through email or a scheduled calendar event. (Read only.)

### LastName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Last name of the suggested contact.

### OccurrenceCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Total number of times the user and the unmatched email address occur together. (Read only.)

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The unique ID of the user associated with the unknown email address. (Read only.)

This field is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

