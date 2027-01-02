---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1377a52921790b0a05b609a402ba9827ce332418faf987112df195649c1c3855
title: OpportunityTeamMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-opportunityteammember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityteammember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04df52918abcd7ba1994e6d02cfbd5d3388d372bdaa490058ae4398c77e6e4c9
products:
  - Salesforce Platform
---
# OpportunityTeamMember

Represents a User on the opportunity team of an Opportunity.

See also UserTeamMember, which represents a User who is on the default Opportunity team of another user.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Name

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 30.0
- **Description:** The team member name. This read-only field is available in API version 30.0 and later.

### OpportunityAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Opportunity access level for this team member. Valid values:

This field is supported in triggers, but not in workflows or validation rules. It’s editable in API version 36.0 and later.
- **Possible values:**
  - **Read** — Read
  - **Edit** — Edit
  - **All** — All

### OpportunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the Opportunity associated with this opportunity team. This field can’t be updated.
- **Relationship name:** Opportunity
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### PhotoUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 32.0
- **Description:** Read only. Retrieves the users Chatter photo URL.

### TeamMemberRole

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Role that the team member has on the opportunity. The org’s admin sets the valid values in the Opportunity Team Roles picklist. Label is **Team Role**.

### Title

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** Read only. Retrieves the user’s title.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the User who is a member of the opportunity team. This field can’t be updated.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

If you create a record for this object and the `OpportunityId` and `UserId` combination matches an existing record, the system updates any modified fields and returns the existing record.

In the user interface, users can set up an opportunity team for the opportunities they own. The opportunity team includes other users that are working on the opportunity with them. This object is available only in organizations that have enabled team selling.

**note:** The behavior for changing ownership of opportunities is different using the user interface when the previous owner is on an opportunity team. For example, when you change the owner of an opportunity using the API, the previous owner's access becomes Read Only or the access specified in your organization-wide default for opportunities, whichever is greater. However, performing this same action in the user interface allows you to select the access level for the previous owner when the previous owner is on an opportunity team.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OpportunityTeamMemberHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md): Introduced in API version 59.0.

