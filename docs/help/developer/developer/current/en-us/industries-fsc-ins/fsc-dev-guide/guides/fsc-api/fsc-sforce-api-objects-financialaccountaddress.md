---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d000e60b48e7d5f74cb0afc5daf1b214294d8e5081d691fc2d813a456a8fa4ca
title: FinancialAccountAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-sforce-api-objects-financialaccountaddress.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-sforce-api-objects-financialaccountaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f656fa8d65d7039763a61c90c8e715d779381159a9eb5f19776c93580a8b55e
products:
  - Financial Services
---



# FinancialAccountAddress

Represents information about each address related to a financial account, such as communication address, billing address, and statement address. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This is a standard object and is available only when you turn on the Financial Account Management Standard Objects setting.

## Fields

### ActiveFromDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date from when the address is active for the financial account.

### ActiveToDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date from when the address stops being active for the financial account.

### Address

- **Type**: address
- **Properties**: Filter
- **Description**: The address of the financial account.

### City

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The city related to a financial account’s address.

### Country

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The country related to a financial account’s address.

### FinancialAccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The financial account related to an address.

  This field is a relationship field.

- **Relationship Name**: FinancialAccount
- **Relationship Type**: Lookup
- **Refers To**: FinancialAccount

### GeocodeAccuracy

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The level of accuracy of a location’s geographical coordinates compared with its physical address. A geocoding service typically provides this value based on the milestone location’s latitude and longitude coordinates.
- **Possible values**:

  - `Address`
  - `Block`
  - `City`
  - `County`
  - `ExtendedZip`—Extended Zip
  - `NearAddress`—Near Address
  - `Neighborhood`
  - `State`
  - `Street`
  - `Unknown`
  - `Zip`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date when a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date when a user viewed this record.

### Latitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The latitude related to a financial account’s address.

### Longitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The longitude related to a financial account’s address.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of this record.

### PostalCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The postal code related to a financial account’s address.

### SourceSystemIdentifier

- **Type**: external lookup
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The unique identifier of this record in an external system.

### State

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The state related to a financial account’s address.

### Street

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The street related to a financial account’s address.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the address type of the financial account.
- **Possible values**:

  - `Billing Address`
  - `Communication Address`
  - `Statement Address`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [FinancialAccountAddressChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [FinancialAccountAddressFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [FinancialAccountAddressHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [FinancialAccountAddressOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [FinancialAccountAddressShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
