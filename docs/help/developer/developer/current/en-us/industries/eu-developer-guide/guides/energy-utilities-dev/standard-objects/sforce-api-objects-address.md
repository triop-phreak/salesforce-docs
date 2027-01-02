---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3fd7407a6f37b24e52647ce5e361290819681f57956981becc34d03e8ab9869
title: Address
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-address.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-address.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8eb9cf38bd060003d5bd571deccb5cd8efaecaf218ad21ac2dfdd7de9ded3860
products:
  - Energy and Utilities
---

# Address

Represents a mailing, billing, or home address. This object is available in API version 62.0 and later.

The standard fields are documented in the [Address](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_address.htm) object reference.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Floor

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The floor number in the address

### HouseNumberSupplement

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: The house number in a street or apartment block in the address

### StreetSupplement1

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: The first line of the street address

### StreetSupplement2

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: The second line of the street address

### UnitNumber

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: The second line of the street address

