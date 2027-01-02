---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 491df3d6516370c02a95bf2108c56298e1d63880aee5930dfda65d583094a822
title: AccountShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-accountshare.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountshare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46e4a319af612c446b78e5c81954151f41d074c5ec771a0afa31c99ad068f7f5
products:
  - Salesforce Platform
---

# AccountShare

Represents a sharing entry on an account.

You can only create, edit, and delete sharing entries for standard objects whose `RowCause` field is set to `Manual` or is a custom value. Sharing entries for standard objects with different `RowCause` values are created as a result of your Salesforce org’s sharing configuration and are read-only. For some sharing mechanisms, such as sharing sets, sharing entries aren’t stored at all.

**note:** While Salesforce currently maintains read-only sharing entries for multiple sharing mechanisms, it’s possible that we’ll stop storing certain share records to improve performance. As a best practice, don’t create customizations that rely on the availability of these sharing entries. Any changes to sharing behavior will be communicated before they occur.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Summer ’20 and later, only users with access to the Account object can access this object. Customer Portal users can't access this object.

## Fields

### AccountAccessLevel

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Level of access that the User or Group has to the Account. This field must be set to an access level that is at least equal to the organization’s default Account access level. In addition, either this field, the `OpportunityAccessLevel` field, or the `CaseAccessLevel` field must be set higher than the organization’s default access level.
- **Possible values:**
  - **Read** — Read
  - **Edit** — Edit
  - **All** — All

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the Account associated with this sharing entry. This field can't be updated.

This is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### CaseAccessLevel

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Level of access that the User or Group has to cases associated with the account. This field must be set to an access level that is at least equal to the organization’s default `CaseAccessLevel`. This field can't be updated via the API if the `AccountAccessLevel` field is set to `All`. You can't update this field for the associated account owner via the API. You must update the account owner’s `CaseAccessLevel` via the Salesforce user interface.
- **Possible values:**
  - **None** — None
  - **Read** — Read
  - **Edit** — Edit

### ContactAccessLevel

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 10.0
- **Description:** Level of access that the User or Group has to contacts associated with the account. This field must be set to an access level that is at least equal to the organization’s default `ContactAccessLevel`. This field can't be updated via the API if the `ContactAccessLevel` field is set to “Controlled by Parent.” You can't update this field for the associated account owner using the API. You must update the account owner’s `ContactAccessLevel` via the Salesforce user interface.
- **Possible values:**
  - **None** — None
  - **Read** — Read
  - **Edit** — Edit

### OpportunityAccessLevel

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Level of access that the User or Group has to opportunities associated with the Account.

This field must be set to an access level that is at least equal to the organization’s default opportunity access level. This field can’t be updated via the API if the `AccountAccessLevel` field is set to `All`. You can't use the API to update this field for the associated Account owner. You must update the Account owner’s opportunityAccessLevel via the Salesforce user interface.
- **Possible values:**
  - **None** — None
  - **Read** — Read
  - **Edit** — Edit

### RowCause

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Reason that this sharing entry exists. If no value is specified, the field defaults to `Manual`. All `RowCause` values except `Manual` and custom values are read-only. After the sharing entry is created, this field can’t be edited.

Valid values include:
- **Possible values:**
  - **Manual** — Manual — The User or Group has access because a User with “All” access manually shared the Account with the user or group.
  - **Owner** — Owner — The User is the owner of the Account
  - **Team** — Team — The User or Group has team access (is an AccountTeamMember).
  - **Rule** — Rule — The User or Group has access via an Account sharing rule.
  - **GuestRule** — GuestRule — The user or group has access via an Account guest user sharing rule.
  - **ImplicitParent** — ImplicitParent — The User or Group has access because they’re the owner of or have sharing access to records related to the account, such as opportunities, cases, contacts, contracts, or orders.
  - **GuestParentImplicit** — GuestParentImplicit — The guest user has access because they have access to records related to the Account, such as opportunities, cases, contacts, contracts, or orders.
  - **LpuParentImplicit** — LpuParentImplicit — The User has access because they have access to records related to the Account, which are owned by high-volume Experience Cloud site users and shared via a share group.
  - **LpuImplicit** — LpuImplicit — The User has access to records owned by high-volume Experience Cloud site users via a share group.
  - **PortalImplicit** — PortalImplicit — The Account is associated with the portal user.
  - **ARImplicit** — ARImplicit — The User, who belongs to a partner or customer account, has access to the Account via an account relationship data sharing rule.
  - **Territory2AssociationManual** — Territory2AssociationManual — With Sales Territories in API version 44.0 and earlier, the `TerritoryManual` reason code was written to AccountShare records when you manually assigned an account to a territory. In API version 45.0 and later, `Territory2AssociationManual` replaces all instances of `TerritoryManual`, and the `Territory2AssociationManual` reason code is written to AccountShare records when you manually assign an account to a territory.
  - **Territory** — Territory — The territory has access via a territory assignment rule.
  - **TerritoryManual** — TerritoryManual — Deprecated starting in API version 45.0 and replaced by the `Territory2AssociationManual` value.

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the User or Group that has been given access to the Account. This field can't be updated.

This is a polymorphic relationship field.
- **Relationship name:** UserOrGroup
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

This object allows you to determine which users and groups can view or edit Account records owned by other users.

If you attempt to create an AccountShare record that matches an existing record, the request updates any modified fields and returns the existing record.

For example, the following code finds all accounts owned by a user and manually shares them to a portal user.

```
QueryResult result = conn.query("SELECT Id FROM Account WHERE OwnerId = '005D0000001LPFB'");
// Create a new AccountShare object
List<AccountShare> shares = new ArrayList<AccountShare>();
for (SObject rec : result.getRecords()) {  
     AccountShare share = new AccountShare();
    share.setAccountId(rec.getId());
    //Set the portal user Id to share the accounts with
    share.setUserOrGroupId("003D000000QA8Tl");
    share.setAccountAccessLevel("Edit");
    share.setOpportunityAccessLevel("Read");
    share.setCaseAccessLevel("Edit");
    shares.add(share);
}
conn.create(shares.toArray(new AccountShare[shares.size()]));
```

This code shares the accounts that the user owns at the time, but not those accounts that are owned later. For these types of shares, use an owner-based sharing rule, such as [AccountOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountownersharingrule.md).

If an account is shared in multiple ways with a user, you don’t always see multiple sharing records. If a user has access to an account for one or more of the following RowCause values, the records in the AccountShare object are compressed into one record with the highest level of access.

- `ImplicitParent`
- `Manual`
- `Owner`

