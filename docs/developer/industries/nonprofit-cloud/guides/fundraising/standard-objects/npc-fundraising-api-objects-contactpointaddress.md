---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5830447e8ad723d067aee3994614986195ca97bdc6d76e5054aa0c79abe4c91
title: ContactPointAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/npc-fundraising-api-objects-contactpointaddress.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-contactpointaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0d7d2a0899ae1ca1c167b94658714533c4774acfd153b5b339b311f33c49a52
products:
  - Nonprofit
---

# ContactPointAddress

Represents a contact’s billing or shipping address, which is associated with an individual or a person account. This object is available in API version 61.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the FundraisingAccess license is enabled and the Fundraising User system permission is assigned to users.

## Fields

### ActiveFromDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the contact’s address became active.

### ActiveToDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the contact’s address is no longer active.

### Address

- **Type**: address
- **Properties**: Filter, Nillable
- **Description**: The full address.

### AddressType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The type of address.
- **Possible values**:

  - `Billing`
  - `Shipping`

### BestTimeToContactEndTime

- **Type**: time
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The latest time to contact the individual.

### BestTimeToContactStartTime

- **Type**: time
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The earliest time to contact the individual.

### BestTimeToContactTimezone

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The timezone applied to the best time to contact the individual.

### City

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address city.

### ContactPointPhoneId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The primary phone number associated with this address.

  This field is a relationship field.

- **Relationship Name**: ContactPointPhone
- **Relationship Type**: Lookup
- **Refers To**: ContactPointPhone

### Country

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address country.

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

### IsDefault

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether a contact’s address is the preferred method of communication (`true`) or not (`false`).
- **Default value**: `false`

### IsPrimary

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether a contact’s address is their primary address (`true`) or not (`false`).
- **Default value**: `false`

### IsThirdPartyAddress

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the address is associated with a third party (`true`) or not (`false`).
- **Default value**: `false`

### IsUndeliverable

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the address is undeliverable (`true`) or not (`false`).
- **Default value**: `false`

### LastAddressStdDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The most recent date and time that the address was evaluated by the address standardization provider.

### LastAddressStdStatus

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The most recent status received from the address standardization provider.

### LastChangeOfAddressDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The most recent date and time that the address was evaluated by the change of address provider.

### LastChangeOfAddressStatus

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The status of the latest change of address request.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last referenced a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### Latitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Used with `Longitude` to specify the precise geolocation of the address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### Longitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Used with `Latitude` to specify the precise geolocation of the address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Required. The name of the contact point address record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the account’s owner associated with this contact.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### ParentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the contact’s parent record. Only an individual or account can be a contact’s parent.

  This field is a polymorphic relationship field.

- **Relationship Name**: Parent
- **Relationship Type**: Master-detail
- **Refers To**: Account, Individual (the master object)

### PostalCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address postal code.

### PreferenceRank

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The preference rank when there are multiple contact point addresses.

### SeasonalEndDay

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The day when the seasonal address of the contact is replaced by the default address.

  Valid values are: `1`–`31`

### SeasonalEndMonth

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The month when the seasonal address of the contact is replaced by the default address.

  Valid values are: `1`–`12`

### SeasonalStartDay

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The day when the seasonal address of the contact replaces the default address.

  Valid values are: `1`–`31`

### SeasonalStartMonth

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The month when the seasonal address of the contact replaces the default address.

  Valid values are: `1`–`12`

### State

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address state.

### Street

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address street.

### UsageType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The usage type of this address. For instance, whether it’s a work address or a home address.
- **Possible values**:

  - `Home`
  - `Inactive`
  - `Temporary`
  - `Work`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ContactPointAddressChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [ContactPointAddressFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ContactPointAddressHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ContactPointAddressOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [ContactPointAddressShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
