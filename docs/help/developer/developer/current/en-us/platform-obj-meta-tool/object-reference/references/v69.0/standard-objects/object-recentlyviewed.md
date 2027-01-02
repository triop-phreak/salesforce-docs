---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 099d9f43c43513a9c3e517be9e53be23d8f705b6ce173a80b9b1653db940a259
title: RecentlyViewed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-recentlyviewed.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recentlyviewed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 762593514db9da263b729f3a9565f9d720d077c9ff08155d27593bfccf1aaff0
products:
  - Salesforce Platform
---
# RecentlyViewed

Represents records or list views that the current user has recently viewed or referenced (by viewing a related record). List views are available in API version 29.0 and later.

## Version

Introduced in API version 25.0.

## Supported Calls

`describeSObjects()`, `query()`, `update()`

## Special Usage Rules

The RecentlyViewed object doesn’t support the Event, Task, Report, KnowledgeArticle, and Article objects.

The RecentlyViewed object supports only certain objects, and supports list views only for those supported objects. Supported objects have the fields `LastReferencedDate` and `LastViewedDate`.

**note:** RecentlyViewed records for users who are members of several communities can’t be retrieved automatically into a map via Apex. This is because records of a user with different networks can result in duplicate IDs that maps don’t support.

## Fields

### Alias

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The alias on the record.

### Email

- **Type:** email
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The email address on the record.

### FirstName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The first name on the record. If the recently viewed record is a user, the value is the user’s first name.

### InformalName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the recently viewed record is an active user (`true`) or not (`false`). This field contains a value only if the recently viewed record is a user.
- **Default value:** false

### Language

- **Type:** picklist
- **Properties:** Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 30.0
- **Description:** The combined language and locale ISO code, which controls the language of the Recently Viewed.

### LastName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The last name on the record.

### MiddleName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name on the recently viewed record or list view. If the recently viewed record is a user, contact, or lead, the value is a concatenation of the `firstname` and `lastname` field values.

### NameOrAlias

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 39.0

### NetworkId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 27.0
- **Description:** ID of the Experience Cloud site that this group is part of. This field is available only if digital experiences is enabled in your org.

You can add a `NetworkId` only when creating a group. You can’t change or add a `NetworkId` for an existing group.
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### Phone

- **Type:** phone
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The phone number on the record.

### ProfileId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If the recently viewed record is a user, this value is the user’s profile ID.

This field is a relationship field.
- **Relationship name:** Profile
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html)

### Salutation

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort, Update

### Suffix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update

### TextName

- **Type:** string
- **Properties:** Update

### Title

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If the recently viewed record is a user, this value is the title of the user; for example CFO or CEO.

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The object type for this recently viewed record or list view. Valid values include any standard or custom objects that RecentlyViewed supports.

### UserRoleId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user role associated with this object.

This field is a relationship field.
- **Relationship name:** UserRole
- **Relationship type:** relationship
- **Refers to:** [UserRole](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userrole.html)

## Usage

This object provides a heterogeneous list of different object types. The list consists of recently viewed records, records that were recently referenced (a related record was viewed), or recently viewed list views. A record is considered viewed when the user sees the record details, but not when the user sees the record in a list with other records. Use this object to programmatically construct a list of recently viewed items specific to the current user. For example, use this object on a custom user interface or for search auto-complete options. You can also retrieve a filtered list of records by object type (`Type`). The RecentlyViewed data is periodically truncated down to 200 records and 200 list views. RecentlyViewed data is retained for 90 days, after which it’s removed on a periodic basis.

Use this query in your code to retrieve a list of all the records and list views that were recently viewed. The results are ordered from most to least recent.

```
SELECT Id, Name
FROM RecentlyViewed
WHERE LastViewedDate !=null
ORDER BY LastViewedDate DESC 
```

Use this query to retrieve data that was either viewed or referenced, but only for a limited set of objects.

```
SELECT Id, Name
FROM RecentlyViewed 
WHERE Type IN ('Account', 'Contact', 'Plan__c')
ORDER BY LastViewedDate DESC 
```

This query retrieves a list of all recently viewed contacts with contact-specific fields, such as the contact’s account name, and the custom website field. Records are ordered from most to least recent.

```
SELECT Account.Name, Title, Email, Phone, Website__c
FROM Contact
WHERE LastViewedDate != NULL 
ORDER BY LastViewedDate DESC
```

