---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bc9776c0e105fdb16ca2c3dfa84078288b5797ebf10ce1db7600b221d60d24a
title: PartyProfileAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-partyprofileaddress.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-partyprofileaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88406392160489e62c1ae2f6e309633f3bc23a2a1398039e610d74fa8b4c2708
products:
  - Financial Services
---

# PartyProfileAddress

Represents information about the address of the party. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Address

- **Type**: address
- **Properties**: Filter, Nillable
- **Description**: The full address.

### AddressType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the type of party address.
- **Possible values**:

  - `Billing`
  - `Owned House`
  - `Rented`
  - `Shipping`
  - `Temporary`

### City

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The city detail for the address. For example, this field is known as MailingCity on Contact.

### Country

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The country detail for the address. For example, this field is known as MailingCountry on Contact.

### GeocodeAccuracy

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The level of accuracy of a location’s geographical coordinates compared with its physical address. A geocoding service typically provides this value based on the address’s latitude and longitude coordinates.
- **Possible values**:

  - `Address`
  - `Block`
  - `City`
  - `County`
  - `ExtendedZip`
  - `NearAddress`
  - `Neighborhood`
  - `State`
  - `Street`
  - `Unknown`
  - `Zip`

### IsPrimaryAddress

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the party's address is the primary address.
- **Default value**: `false`

### IsCurrentAddress

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the party profile address is the current address (true) or not (false).
- **Default value**: `false`

### IsNegativeAddress

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the address is in a high risk locality where there are more than usual loan defaults.
- **Default value**: `false`

### IsPermanentAddress

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the address of the party profile is a permanent address (true) or not (false).
- **Default value**: `false`

### IsVerified

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The status of the party profile address verification.
- **Possible values**:

  - `In Progress`
  - `Not Verified`
  - `Verification In Progress`
  - `Verification Unsuccessful`
  - `Verified`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Latitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Used with Longitude to specify the precise geolocation of the address. For example, this field is known as MailingLatitude on Contact.

### Longitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Used with Latitude to specify the precise geolocation of the address. For example, this field is known as MailingLongitude on Contact.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the party profile address record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the record owner.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### PartyProfileId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The party profile that's associated with the address.

  This field is a relationship field.

- **Relationship Name**: PartyProfile
- **Relationship Type**: Lookup
- **Refers To**: PartyProfile

### PostalCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The postal code for the address. For example, this field is known as MailingPostalCode on Contact.

### State

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The state detail for the address. For example, this field is known as MailingState on Contact.

### Street

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The street detail for the address. For example, this field is known as MailingStreet on Contact.

### ValidityEndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date until when the party profile address is valid.

### ValidityStartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the party profile address becomes valid.

### VerificationDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the party profile address was verified.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartyProfileAddressChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [PartyProfileAddressFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PartyProfileAddressHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [PartyProfileAddressOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [PartyProfileAddressShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
