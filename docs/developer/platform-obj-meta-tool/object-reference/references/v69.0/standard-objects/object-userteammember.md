---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ab15170d5e4388bf2004b0e225c04df6ee48df384ed7ee7a19a2ed5981ed646
title: UserTeamMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userteammember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userteammember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13fd37b8266f63ff25933d5f113c7f1a5c1c6db7cddf43671bd281f0c2102fe3
products:
  - Salesforce Platform
---
# UserTeamMember

Represents a single User on the default opportunity team of another User.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- - This object is available only in organizations that have enabled the team selling functionality.
- Customer Portal users can’t access this object.

## Fields

### OpportunityAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Level of access that the team member has to opportunities for which the user has added his or her default opportunity team.

This field must be set to an access level that is higher than the organization’s default access level for opportunities.
- **Possible values:**
  - **Read** — Read
  - **Edit** — Edit

### TeamMemberRole

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Role that the team member has on opportunities for which the User has added his or her default opportunity team. The valid values are set by the organization’s administrator in the Opportunity Team Roles picklist. Label is **Team Role**.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the User who is a member of the default opportunity team. This field can’t be updated.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

If you attempt to create a record that matches an existing record, the create request updates any modified fields and returns the existing record.

Users can set up their default opportunity team to include other users that typically work with them on opportunities.

