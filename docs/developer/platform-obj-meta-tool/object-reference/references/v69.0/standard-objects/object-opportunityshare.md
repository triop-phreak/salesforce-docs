---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c169687e9162250b82ce5debf73d3e8dcb1d96113c84c6024c05e198a0d0ec6
title: OpportunityShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-opportunityshare.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityshare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11571c0035d46788668c698c972c8cce3a8a7d8a61ccadf391f3216eb797482d
products:
  - Salesforce Platform
---
# OpportunityShare

Represents a sharing entry on an Opportunity.

You can only create, edit, and delete sharing entries for standard objects whose `RowCause` field is set to `Manual` or is a custom value. Sharing entries for standard objects with different `RowCause` values are created as a result of your Salesforce org’s sharing configuration and are read-only. For some sharing mechanisms, such as sharing sets, sharing entries aren’t stored at all.

**note:** While Salesforce currently maintains read-only sharing entries for multiple sharing mechanisms, it’s possible that we’ll stop storing certain share records to improve performance. As a best practice, don’t create customizations that rely on the availability of these sharing entries. Any changes to sharing behavior will be communicated before they occur.

## Supported Calls

`describeSObjects()`, `create()`, `delete()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Summer ’20 and later, only users with access to the Opportunity object can access this object.

## Fields

### OpportunityAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Level of access that the user or group has to the opportunity. This field must be set to an access level that’s higher than the org’s default access level for opportunities.
- **Possible values:**
  - **Read** — Read
  - **Edit** — Edit
  - **All** — All — This value is not valid when creating, updating, or deleting records.

### OpportunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the opportunity associated with this sharing entry. This field can’t be updated.

This is a relationship field.
- **Relationship name:** Opportunity
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### RowCause

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Reason that this sharing entry exists. If no value is specified, the field defaults to `Manual`. All `RowCause` values except `Manual` and custom values are read-only. After the sharing entry is created, this field can’t be edited.

Valid values include:
- **Possible values:**
  - **Owner** — Owner — The User is the owner of the opportunity.
  - **Manual** — Manual — The User or Group has access because a user with “All” access manually shared the opportunity with the user or group.
  - **Rule** — Rule — The User or Group has access via an opportunity sharing rule.
  - **GuestRule** — GuestRule — The User or Group has access via an opportunity guest user sharing rule.
  - **ImplicitChild** — ImplicitChild — The User or Group has access to the opportunity on the account associated with this opportunity. After faster account sharing recalculation is enabled, sharing entries with this value aren’t returned in queries. Instead of storing implicit child shares, record access is determined dynamically.
  - **LpuImplicit** — LpuImplicit — The User has access to records owned by high-volume Experience Cloud site users via a share group.
  - **ARImplicit** — ARImplicit — The User, who belongs to a partner or customer account, has access to the opportunity via an account relationship data sharing rule.
  - **Sales Team** — Sales Team — The User has access to the opportunity because the user is on the opportunity sales team for the opportunity. The OpportunityTeamMember object sets the access level. See OpportunityTeamMember for more information.
  - **Territory** — Territory — The forecast manager has access because they are assigned to a territory above the territory that is assigned the opportunity.

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the user or group that has been given access to the opportunity. This field can’t be updated.

This is a polymorphic relationship field.
- **Relationship name:** UserOrGroup
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

This object allows you to determine which users and groups can view or edit opportunities owned by other users.

**note:** After faster account sharing recalculation is enabled for your org, we no longer store implicit share records between accounts and their child opportunity records. Sharing entries that have a value of `ImplicitChild` in the `RowCause` field aren’t returned when you query this object. Instead, the system dynamically determines whether users can access child opportunity records when they try to access them. This change speeds up ownership and sharing recalculation for accounts.

For more information, see the [Faster Account Sharing Recalculation](https://help.salesforce.com/s/articleView?id=000394638&type=1) knowledge article.

If you attempt to create a record that matches an existing record, any modified fields are updated, the system returns the existing record.

If an opportunity is shared in multiple ways with a user, you don’t always see multiple sharing records. If a user has access to an opportunity for one or more of the following RowCause values, the records in the OpportunityShare object are compressed into one record with the highest level of access.

- `Manual`
- `Owner`

