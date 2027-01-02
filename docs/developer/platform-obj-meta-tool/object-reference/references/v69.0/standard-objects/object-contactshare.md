---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96fdb4fa212075b5934a6214f90f3ff1050e6d073aa115ef57342cd71af99a18
title: ContactShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contactshare.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactshare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7392ad95ba7daa570043a141b03145dc3b16f59bd7540cec95c4524796bf09f0
products:
  - Salesforce Platform
---

# ContactShare

Represents a list of access levels to a Contact along with an explanation of the access level. For example, if you have access to a record because you own it, the `ContactAccessLevel` is `All` and `RowCause` is Owner.

You can only create, edit, and delete sharing entries for standard objects whose `RowCause` field is set to `Manual` or is a custom value. Sharing entries for standard objects with different `RowCause` values are created as a result of your Salesforce org’s sharing configuration and are read-only. For some sharing mechanisms, such as sharing sets, sharing entries aren’t stored at all.

**note:** While Salesforce currently maintains read-only sharing entries for multiple sharing mechanisms, it’s possible that we’ll stop storing certain share records to improve performance. As a best practice, don’t create customizations that rely on the availability of these sharing entries. Any changes to sharing behavior will be communicated before they occur.

## Version

Introduced in API version 10.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- As of Summer ’20 and later, only users with access to the Contact object can access this object.

## Fields

### ContactAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Level of access that the User or Group has to cases associated with the account Contact. This field must be set to an access level that is higher than the organization’s default access level for contacts.
- **Possible values:**
  - **Read** — Read
  - **Edit** — Edit
  - **All** — All

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the Contact associated with this sharing entry. This field can't be updated.

This is a relationship field.
- **Relationship name:** Contact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### RowCause

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Reason that this sharing entry exists. If no value is specified, the field defaults to `Manual`. All `RowCause` values except `Manual` and custom values are read-only. After the sharing entry is created, this field can’t be edited. Valid values include:
- **Possible values:**
  - **Rule** — Rule — The User or Group has access via a Contact sharing rule.
  - **GuestRule** — GuestRule — The User or Group has access via a Contact guest user sharing rule.
  - **ImplicitChild** — ImplicitChild — The User or Group has access to the Contact via sharing access on the associated Account. After faster account sharing recalculation is enabled for your org, sharing entries with this value aren’t returned in queries. Instead of storing implicit child shares, record access is determined dynamically.
  - **ImplicitPerson** — ImplicitPerson — The User or Group has access to the business contact of a person account via access to the person account itself.
  - **GuestPersonImplicit** — GuestPersonImplicit — The guest user has access to the business contact of a person account via a Contact sharing rule.
  - **PortalImplicit** — PortalImplicit — The Contact is associated with the portal user.
  - **LpuImplicit** — LpuImplicit — The User has access to records owned by high-volume Experience Cloud site users via a share group.
  - **ARImplicit** — ARImplicit — The User, who belongs to a partner or customer account, has access to the Contact via an account relationship data sharing rule.
  - **Manual** — Manual — The User or Group has access because a User with “All” access manually shared the Contact with them.
  - **Owner** — Owner — The User is the owner of the Contact.

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the User or Group that has been given access to the Contact. This field can't be updated.

This is a polymorphic relationship field.
- **Relationship name:** UserOrGroup
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

This object allows you to determine which users and groups can view or edit Contact records owned by other users.

**note:** After faster account sharing recalculation is enabled for your org, we no longer store implicit share records between accounts and their child contact records. Sharing entries that have a value of `ImplicitChild` in the `RowCause` field aren’t returned when you query this object. Instead, the system dynamically determines whether users can access child contact records when they try to access them. This change speeds up ownership and sharing recalculation for accounts.

For more information, see the [Faster Account Sharing Recalculation](https://help.salesforce.com/s/articleView?id=000394638&type=1) knowledge article.

