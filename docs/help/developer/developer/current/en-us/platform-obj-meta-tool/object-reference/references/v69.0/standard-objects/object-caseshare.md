---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a569dbe2142938c235cb5b1d0ebc326a1c883578eb4c9f2d375a90b089915c85
title: CaseShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-caseshare.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-caseshare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53cae9586a8e1f64104d8d848a44cdf07f9c462c33c8800c0beb24b047af4c0f
products:
  - Salesforce Platform
---

# CaseShare

Represents a sharing entry on a Case.

You can only create, edit, and delete sharing entries for standard objects whose `RowCause` field is set to `Manual` or is a custom value. Sharing entries for standard objects with different `RowCause` values are created as a result of your Salesforce org’s sharing configuration and are read-only. For some sharing mechanisms, such as sharing sets, sharing entries aren’t stored at all.

**note:** While Salesforce currently maintains read-only sharing entries for multiple sharing mechanisms, it’s possible that we’ll stop storing certain share records to improve performance. As a best practice, don’t create customizations that rely on the availability of these sharing entries. Any changes to sharing behavior will be communicated before they occur.

## Version

Introduced in API version 3.0.

## Supported Calls

`describeSObjects()`, `create()`, `delete()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Summer ’20 and later, only users with access to the Case object can access this object.

## Fields

### CaseAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Level of access that the User or Group has to the Case.

This field must be set to an access level that is higher than the organization’s default access level for cases.
- **Possible values:**
  - **Read** — Read
  - **Edit** — Edit
  - **All** — All

### CaseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the Case associated with this sharing entry. This field can't be updated.

This is a relationship field.
- **Relationship name:** Case
- **Relationship type:** relationship
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### RowCause

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Reason that this sharing entry exists. If no value is specified, the field defaults to `Manual`. All `RowCause` values except `Manual` and custom values are read-only. After the sharing entry is created, this field can’t be edited.

Valid values include:
- **Possible values:**
  - **Manual** — Manual — The User or Group has access because a user with “All” access manually shared the Case with them.
  - **Owner** — Owner — The User is the owner of the [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.md).
  - **ImplicitChild** — ImplicitChild — The User or Group has access to the Case on the Account associated with this Case. After faster account sharing recalculation is enabled for your org, sharing entries with this value aren’t returned in queries. Instead of storing implicit child shares, record access is determined dynamically.
  - **RelatedPortalUser** — RelatedPortalUser — The portal user is the contact on the Case.
  - **Rule** — Rule — The User or Group has access via a Case sharing rule.
  - **GuestRule** — GuestRule — The User or Group has access via a Case guest user sharing rule.
  - **Team** — Team — The User or Group has team access.
  - **LpuImplicit** — LpuImplicit — The User has access to records owned by high-volume Experience Cloud site users via a share group.
  - **ARImplicit** — ARImplicit — The User, who belongs to a partner or customer account, has access to the Case via an account relationship data sharing rule.

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the User or Group that has been given access to the Case. This field can't be updated.

This is a polymorphic relationship field.
- **Relationship name:** UserOrGroup
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

This object allows you to determine which users and groups can view and edit Case records owned by other users. If you attempt to create a record that matches an existing record, request updates any modified fields and returns the existing record.

**note:** After faster account sharing recalculation is enabled for your org, we no longer store implicit share records between accounts and their child case records. Sharing entries that have a value of `ImplicitChild` in the `RowCause` field aren’t returned when you query this object. Instead, the system dynamically determines whether users can access child case records when they try to access them. This change speeds up ownership and sharing recalculation for accounts.

For more information, see the [Faster Account Sharing Recalculation](https://help.salesforce.com/s/articleView?id=000394638&type=1) knowledge article.

