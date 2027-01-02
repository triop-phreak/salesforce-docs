---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83696385921235faac6169a19dee3a208838c4264449994af34e9dd5ac64913a
title: PartyCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/fundraising-api-objects-partycategory.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-partycategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0e881e7d6f15ab86d7d61b06de7177a96f99251267864126b2d03d9e16464c6
products:
  - Nonprofit
---

# PartyCategory

The criteria for categorizing contacts and accounts based on specific classification information for a specified time period. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Fundraising Access license is enabled and the Fundraising User system permission is assigned to users.

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The account ID related to the classification record.

  This field is a relationship field.

- **Relationship Name**: Account
- **Refers To**: Account

### Classification

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The classification associated with the contact or account.
- **Possible values**:

  - `High Net Worth Prospect`
  - `Influencer Prospect`
  - `LYBUNT`
  - `Lapsed Donor`
  - `Legacy Prospect`
  - `Lifetime Stewardship`
  - `SYBUNT`
  - `Top 100`
  - `Top 25`
  - `Undergrad or Grad Prospect`

### ContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The contact ID related to the classification record.

  This field is a relationship field.

- **Relationship Name**: Contact
- **Refers To**: Contact

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The end date of the classification.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**:

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**:

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The ID of the classification record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**:

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The start date of the classification.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the classification record.
- **Possible values**:

  - `Active`
  - `Archived`
  - `Error`
  - `Inactive`
  - `Pending`
  - `Superseded`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartyCategoryHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [PartyCategoryOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [PartyCategoryShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
