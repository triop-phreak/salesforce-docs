---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01f64a85e827eb3af188a7bfe6ef0893758f34815bb87452b16a4d4a38a61d6f
title: LoginGeo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-logingeo.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-logingeo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f1d745f0ea472327faf1faec05aee7465a2f323775f3856cafd26097e2210aa
products:
  - Salesforce Platform
---
# LoginGeo

Represents the geographic location of the user’s IP address for a login event. Due to the nature of geolocation technology, the accuracy of geolocation fields (for example, country, city, postal code) may vary.

## Version

Introduced in API version 34.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Only users with Manage Users permissions can access this object.

## Fields

### City

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The city where the user’s IP address is physically located. This value is not localized.

### Country

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The country where the user’s IP address is physically located. This value is not localized.

### CountryIso

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ISO 3166 code for the country where the user’s IP address is physically located. For more information, see [Country Codes - ISO 3166](http://www.iso.org/iso/country_codes.htm)

### Latitude

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The latitude where the user’s IP address is physically located.

### LoginTime

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** Time of the login attempt, in GMT time zone.

### Longitude

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The longitude where the user’s IP address is physically located.

### PostalCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The postal code where the user’s IP address is physically located. This value is not localized.

### Subdivision

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the subdivision where the user’s IP address is physically located. In the U.S., this value is usually the state name (for example, Pennsylvania). This value is not localized.

## Usage

The API allows you to do many powerful queries. A few examples are:

| Sample Query | Query String |
| --- | --- |
| Query showing the country for a login event, where `Id=LoginGeoId` from AuthSession | `SELECT Country FROM LoginGeo WHERE Id = '0LE###############'` |
| Query showing the city and postal code for a login event, where `Id=LoginGeoId` from LoginHistory | `SELECT City, PostalCode FROM LoginGeo WHERE Id = '0SO###############'` |

