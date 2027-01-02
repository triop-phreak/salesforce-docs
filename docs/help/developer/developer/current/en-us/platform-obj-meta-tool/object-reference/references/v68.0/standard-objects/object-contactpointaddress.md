---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac0950c0ff709909764116e986ccb3c63e1df05eae3908889f0a52025535637c
title: ContactPointAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contactpointaddress.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04767a960975e93a2545d329d87602c7dd02b8528c7f4d7d05b9ec403c26a1ba
products:
  - Salesforce Platform
---
# ContactPointAddress

Represents a contact’s billing or shipping address, which is associated with an individual or person account.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if Data Protection and Privacy is enabled.

## Fields

### ActiveFromDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date when the contact’s address became active.

### ActiveToDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date when the contact’s address is no longer active.

### Address

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The full address.

### AddressFirstName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 57.0

### AddressLastName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 57.0

### AddressMiddleName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 57.0

### AddressType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Indicates the type of address.
- **Possible values:**
  - **Billing** — Billing
  - **Shipping** — Shipping

### BestTimeToContactEndTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The latest time to contact the individual.

### BestTimeToContactStartTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The earliest time to contact the individual.

### BestTimeToContactTimezone

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The time zone applied to the best time to contact the individual.

### City

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The address city.

### CompanyName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 57.0

### ContactPointPhoneId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Represents the primary phone number associated with this address.

This is a relationship field.
- **Relationship name:** ContactPointPhone
- **Relationship type:** relationship
- **Refers to:** [ContactPointPhone](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointphone.html)

### Country

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The address country.

### CountryCode

- **Type:** string
- **Properties:** Create, Nillable, Update

### GeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The level of accuracy of a location’s geographical coordinates compared with its physical address. A geocoding service typically provides this value based on the address’s latitude and longitude coordinates.
- **Possible values:**
  - **Address** — Address
  - **Block** — Block
  - **City** — City
  - **County** — County
  - **ExtendedZip** — ExtendedZip
  - **NearAddress** — NearAddress
  - **Neighborhood** — Neighborhood
  - **State** — State
  - **Street** — Street
  - **Unknown** — Unknown
  - **Zip** — Zip

### IsDefault

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether a contact’s address is the preferred method of communication (`true`) or not (`false`). The default value is `false`.
- **Default value:** false

### IsPrimary

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether a contact’s address is their primary address (`true`) or not (`false`). The default value is `false`.
- **Default value:** false

### IsThirdPartyAddress

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 57.0
- **Description:** Indicates whether the address is associated with a third party (`true`) or not (`false`). The default value is `false`.
- **Default value:** false

### Latitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `Longitude` to specify the precise geolocation of the address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### Longitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `Latitude` to specify the precise geolocation of the address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The name of the contact point address record.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the contact’s parent record. Only an individual or account can be a contact’s parent. Because this is a master-detail relationship, users must have Edit access to the parent record to create or modify a Contact Point Address.

This is a polymorphic relationship field.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Individual](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individual.html)

### PhoneNumber

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 57.0

### PostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The address postal code.

### PreferenceRank

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** Preference rank when there are multiple contact point addresses.

### State

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The address state.

### StateCode

- **Type:** string
- **Properties:** Create, Nillable, Update

### Street

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The address street.

### UsageType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** Specify the usage type of this address. For instance, whether it’s a work address or a home address.
- **Possible values:**
  - **Home** — Home
  - **Inactive** — Inactive
  - **Temporary** — Temporary
  - **Work** — Work

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ContactPointAddressChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [ContactPointAddressHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ContactPointAddressShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

