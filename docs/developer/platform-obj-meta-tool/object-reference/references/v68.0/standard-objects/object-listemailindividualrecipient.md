---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dde9e0f7a62f233f440f3d0bd4a4f25ca716d8e91e0e39c52d979135ecf2166e
title: ListEmailIndividualRecipient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-listemailindividualrecipient.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listemailindividualrecipient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ee309092f55639c69a81307a3d313d6b9c07cb095febc88b3395cd8d056cbc6
products:
  - Salesforce Platform
---
# ListEmailIndividualRecipient

For a list email in Salesforce, represents a recipient. Each record represents a link from a list email to exactly one recipient for that list email. Recipients can be contacts, leads, or campaign members. Has a one-to-many relationship with ListEmail.

The visibility and accessibility of this object is inherited from the related list email.

## Version

Introduced in API version 44.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionCadenceStepTrackerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Understand which action cadence step tracker the list email individual recipient is related to. Used for automated emails in Sales Engagement.

Users must have the Sales Engagement Cadence Creator or Sales Engagement User permission enabled.
- **Relationship name:** ActionCadenceStepTracker
- **Relationship type:** relationship
- **Refers to:** [ActionCadenceStepTracker](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadencesteptracker.html)

### ListEmailId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The related list email record. Required on record creation; read-only otherwise.

This is a relationship field.
- **Relationship name:** ListEmail
- **Relationship type:** masterdetail
- **Refers to:** [ListEmail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listemail.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated name of the list email recipient source.

### RecipientId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** the contact, lead, person account, or campaign member ID of the individual list email recipient.

This is a relationship field.
- **Relationship name:** Recipient
- **Relationship type:** polymorphic
- **Refers to:** [CampaignMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaignmember.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

