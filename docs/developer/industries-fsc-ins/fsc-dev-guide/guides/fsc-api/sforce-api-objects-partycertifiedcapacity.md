---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f41f49199779d6676b30d3e81bb5d9ae7090405a7aa45fc2498de9fdf872fbd0
title: PartyCertifiedCapacity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-partycertifiedcapacity.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-partycertifiedcapacity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cadc9cfb8d4b3d32de99ccb6da4b3593403acd0e6ac4770eb472162f0e1eed56
products:
  - Financial Services
---

# PartyCertifiedCapacity

Represents the information captured from the certificate of capacity, such as the party's capacity to work, a timeline for recovery, and return to work. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Capacity

- **Type**: percent
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The percentage of capacity the party is able to work.

### ClaimId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The Claim associated with the Party Certified Capacity.

  This field is a relationship field.

- **Relationship Name**: Claim
- **Relationship Type**: Lookup
- **Refers To**: Claim

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: If multiple currencies are enabled, this field contains the currency ISO code associated with the record.
- **Default value**: `USD`
- **Possible values**:

  - `AED`—UAE Dirham
  - `CAD`—Canadian Dollar
  - `GBP`—British Pound
  - `JPY`—Japanese Yen
  - `USD`—U.S. Dollar

### EffectiveEndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The end date of the period the certificate is effective for.

### EffectiveStartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The start date of the period the certificate is effective for.

### ExpectedWorkReturnDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The expected date the party returns to work.

### FullCapacityFromDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date the party has the full capacity to work.

### IssueDate

- **Type**: date
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The date the certificate was issued.

### IssuerId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The Issuer of the Party Certified Capacity.

  This field is a polymorphic relationship field.

- **Relationship Name**: Issuer
- **Relationship Type**: Lookup
- **Refers To**: Account, Contact, HealthcareProvider

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of the party certified capacity.

### NoCapacityEndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The end date of the certified period in which the party has no capacity to work.

### NoCapacityStartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The start date of the certified period in which the party has no capacity to work.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The Owner associated with the Party Certified Capacity.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### PartialCapacityEndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The end date of the certified period in which the party has some capacity to work.

### PartialCapacityStartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The start date of the certified period in which the party has some capacity to work.

### PartyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The Party associated with the Party Certified Capacity.

  This field is a polymorphic relationship field.

- **Relationship Name**: Party
- **Relationship Type**: Lookup
- **Refers To**: Account, ClaimParticipant, Contact

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the certificate.
- **Possible values**:

  - `Active`
  - `Expired`
  - `Pending Approval`
  - `Submitted`

### UsageType

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Internal field. Specifies the application using the entity to populate data.
- **Possible values**:

  - `Claim`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartyCertifiedCapacityChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 63.0 and later.

- [PartyCertifiedCapacityFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PartyCertifiedCapacityHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [PartyCertifiedCapacityOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [PartyCertifiedCapacityShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
