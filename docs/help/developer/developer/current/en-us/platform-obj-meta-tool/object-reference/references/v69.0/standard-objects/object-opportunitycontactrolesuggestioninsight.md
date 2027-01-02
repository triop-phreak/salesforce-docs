---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19e4e78c71023030ff4fc1fa962a1c8b9fd919b2aa8883d1723cbe1731371574
title: OpportunityContactRoleSuggestionInsight
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-opportunitycontactrolesuggestioninsight.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitycontactrolesuggestioninsight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88a043d1710eea2e960a0d24867f67a78e17038a2da887683106a29909767c4f
products:
  - Salesforce Platform
---
# OpportunityContactRoleSuggestionInsight

Represents a suggestion for a new opportunity contact role.

## Version

Introduced in API version 42.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `query()`, `retrieve()`

## Special Access Rules
- To add or decline opportunity contact role suggestions, users need a Sales Cloud Einstein license, edit access on opportunities, and read or edit access on contacts. As of the Spring ’20 release, Pardot and Sales Engagement users no longer have access to this object.

## Fields

### Activity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the related contact record.
- **Relationship name:** Contact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### CreatedRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 43.0
- **Description:** The ID of the created opportunity contact role record.
- **Relationship name:** CreatedRecord
- **Relationship type:** relationship
- **Refers to:** [OpportunityContactRole](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitycontactrole.html)

### IsPrimary

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### LastOperationUserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the user who last performed a related operation.
- **Relationship name:** LastOperationUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Einstein Opportunity Contact Role Suggestion.

### OpportunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the related opportunity.
- **Relationship name:** Opportunity
- **Relationship type:** masterdetail
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### OpportunityName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### RationaleLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The reason why this is a suggested opportunity contact role.

### Role

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The role of the suggested opportunity contact role.

### Score

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the suggested contact. Possible values include:

- New
- Pending
- Added
- Declined

## Usage

This object is read-only and isn’t supported in workflows, triggers, or process builder.

