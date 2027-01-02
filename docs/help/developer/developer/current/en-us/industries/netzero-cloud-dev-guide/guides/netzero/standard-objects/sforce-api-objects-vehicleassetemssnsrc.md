---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4eaf1e962af51a996888f6901010824d17dd9e80ea26b2985948d1f4153fd07b
title: VehicleAssetEmssnSrc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-vehicleassetemssnsrc.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-vehicleassetemssnsrc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e805c3bd997e3f4e335b34bd346460871e86e30695ae07552025dd5f07e8d9d5
products:
  - Net Zero
---

# VehicleAssetEmssnSrc

Represents assets that are mobile in nature, use energy that can be recorded, and are the source of greenhouse gas emissions. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountNameId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the company, it's subsidiary, or it's business unit for which you are doing carbon accounting. This field is a relationship field.
-   **Relationship Name**: AccountName
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### BusinessRegion

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The business region where this asset is located.
-   **Possible values**:

    -   `AMER`
    -   `ANZ`
    -   `APAC`
    -   `Africa`
    -   `Central America`
    -   `Central Asia`
    -   `EMEA`
    -   `Europe`
    -   `LATAM`
    -   `Middle East`
    -   `North America`
    -   `South America`
    -   `Southeast Asia`

### City

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The city where this asset is located.

### Country

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The country where this asset is located.
-   **Possible values**:

    -   `AD`—Andorra
    -   `AE`—United Arab Emirates
    -   `AF`—Afghanistan
    -   `AG`—Antigua and Barbuda
    -   `AI`—Anguilla
    -   `AL`—Albania
    -   `AM`—Armenia
    -   `AO`—Angola
    -   `AQ`—Antarctica
    -   `AR`—Argentina
    -   `AT`—Austria
    -   `AU`—Australia
    -   `AW`—Aruba
    -   `AX`—Aland Islands
    -   `AZ`—Azerbaijan
    -   `BA`—Bosnia and Herzegovina
    -   `BB`—Barbados
    -   `BD`—Bangladesh
    -   `BE`—Belgium
    -   `BF`—Burkina Faso
    -   `BG`—Bulgaria
    -   `BH`—Bahrain
    -   `BI`—Burundi
    -   `BJ`—Benin
    -   `BL`—Saint Barthélemy
    -   `BM`—Bermuda
    -   `BN`—Brunei Darussalam
    -   `BO`—Bolivia, Plurinational State of
    -   `BQ`—Bonaire, Sint Eustatius and Saba
    -   `BR`—Brazil
    -   `BS`—Bahamas
    -   `BT`—Bhutan
    -   `BV`—Bouvet Island
    -   `BW`—Botswana
    -   `BY`—Belarus
    -   `BZ`—Belize
    -   `CA`—Canada
    -   `CC`—Cocos (Keeling) Islands
    -   `CD`—Congo, the Democratic Republic of the
    -   `CF`—Central African Republic
    -   `CG`—Congo
    -   `CH`—Switzerland
    -   `CI`—Cote d'Ivoire
    -   `CK`—Cook Islands
    -   `CL`—Chile
    -   `CM`—Cameroon
    -   `CN`—China
    -   `CO`—Colombia
    -   `CR`—Costa Rica
    -   `CU`—Cuba
    -   `CV`—Cape Verde
    -   `CW`—Curaçao
    -   `CX`—Christmas Island
    -   `CY`—Cyprus
    -   `CZ`—Czechia
    -   `DE`—Germany
    -   `DJ`—Djibouti
    -   `DK`—Denmark
    -   `DM`—Dominica
    -   `DO`—Dominican Republic
    -   `DZ`—Algeria
    -   `EC`—Ecuador
    -   `EE`—Estonia
    -   `EG`—Egypt
    -   `EH`—Western Sahara
    -   `ER`—Eritrea
    -   `ES`—Spain
    -   `ET`—Ethiopia
    -   `FI`—Finland
    -   `FJ`—Fiji
    -   `FK`—Falkland Islands (Malvinas)
    -   `FO`—Faroe Islands
    -   `FR`—France
    -   `GA`—Gabon
    -   `GB`—United Kingdom
    -   `GD`—Grenada
    -   `GE`—Georgia
    -   `GF`—French Guiana
    -   `GG`—Guernsey
    -   `GH`—Ghana
    -   `GI`—Gibraltar
    -   `GL`—Greenland
    -   `GM`—Gambia
    -   `GN`—Guinea
    -   `GP`—Guadeloupe
    -   `GQ`—Equatorial Guinea
    -   `GR`—Greece
    -   `GS`—South Georgia and the South Sandwich Islands
    -   `GT`—Guatemala
    -   `GW`—Guinea-Bissau
    -   `GY`—Guyana
    -   `HM`—Heard Island and McDonald Islands
    -   `HN`—Honduras
    -   `HR`—Croatia
    -   `HT`—Haiti
    -   `HU`—Hungary
    -   `ID`—Indonesia
    -   `IE`—Ireland
    -   `IL`—Israel
    -   `IM`—Isle of Man
    -   `IN`—India
    -   `IO`—British Indian Ocean Territory
    -   `IQ`—Iraq
    -   `IR`—Iran, Islamic Republic of
    -   `IS`—Iceland
    -   `IT`—Italy
    -   `JE`—Jersey
    -   `JM`—Jamaica
    -   `JO`—Jordan
    -   `JP`—Japan
    -   `KE`—Kenya
    -   `KG`—Kyrgyzstan
    -   `KH`—Cambodia
    -   `KI`—Kiribati
    -   `KM`—Comoros
    -   `KN`—Saint Kitts and Nevis
    -   `KP`—Korea, Democratic People's Republic of
    -   `KR`—Korea, Republic of
    -   `KW`—Kuwait
    -   `KY`—Cayman Islands
    -   `KZ`—Kazakhstan
    -   `LA`—Lao People's Democratic Republic
    -   `LB`—Lebanon
    -   `LC`—Saint Lucia
    -   `LI`—Liechtenstein
    -   `LK`—Sri Lanka
    -   `LR`—Liberia
    -   `LS`—Lesotho
    -   `LT`—Lithuania
    -   `LU`—Luxembourg
    -   `LV`—Latvia
    -   `LY`—Libya
    -   `MA`—Morocco
    -   `MC`—Monaco
    -   `MD`—Moldova, Republic of
    -   `ME`—Montenegro
    -   `MF`—Saint Martin (French part)
    -   `MG`—Madagascar
    -   `MK`—North Macedonia
    -   `ML`—Mali
    -   `MM`—Myanmar
    -   `MN`—Mongolia
    -   `MO`—Macao
    -   `MQ`—Martinique
    -   `MR`—Mauritania
    -   `MS`—Montserrat
    -   `MT`—Malta
    -   `MU`—Mauritius
    -   `MV`—Maldives
    -   `MW`—Malawi
    -   `MX`—Mexico
    -   `MY`—Malaysia
    -   `MZ`—Mozambique
    -   `NA`—Namibia
    -   `NC`—New Caledonia
    -   `NE`—Niger
    -   `NF`—Norfolk Island
    -   `NG`—Nigeria
    -   `NI`—Nicaragua
    -   `NL`—Netherlands
    -   `NO`—Norway
    -   `NP`—Nepal
    -   `NR`—Nauru
    -   `NU`—Niue
    -   `NZ`—New Zealand
    -   `OM`—Oman
    -   `PA`—Panama
    -   `PE`—Peru
    -   `PF`—French Polynesia
    -   `PG`—Papua New Guinea
    -   `PH`—Philippines
    -   `PK`—Pakistan
    -   `PL`—Poland
    -   `PM`—Saint Pierre and Miquelon
    -   `PN`—Pitcairn
    -   `PS`—Palestine
    -   `PT`—Portugal
    -   `PY`—Paraguay
    -   `QA`—Qatar
    -   `RE`—Reunion
    -   `RO`—Romania
    -   `RS`—Serbia
    -   `RU`—Russian Federation
    -   `RW`—Rwanda
    -   `SA`—Saudi Arabia
    -   `SB`—Solomon Islands
    -   `SC`—Seychelles
    -   `SD`—Sudan
    -   `SE`—Sweden
    -   `SG`—Singapore
    -   `SH`—Saint Helena, Ascension and Tristan da Cunha
    -   `SI`—Slovenia
    -   `SJ`—Svalbard and Jan Mayen
    -   `SK`—Slovakia
    -   `SL`—Sierra Leone
    -   `SM`—San Marino
    -   `SN`—Senegal
    -   `SO`—Somalia
    -   `SR`—Suriname
    -   `SS`—South Sudan
    -   `ST`—Sao Tome and Principe
    -   `SV`—El Salvador
    -   `SX`—Sint Maarten (Dutch part)
    -   `SY`—Syrian Arab Republic
    -   `SZ`—Eswatini
    -   `TC`—Turks and Caicos Islands
    -   `TD`—Chad
    -   `TF`—French Southern Territories
    -   `TG`—Togo
    -   `TH`—Thailand
    -   `TJ`—Tajikistan
    -   `TK`—Tokelau
    -   `TL`—Timor-Leste
    -   `TM`—Turkmenistan
    -   `TN`—Tunisia
    -   `TO`—Tonga
    -   `TR`—Türkiye
    -   `TT`—Trinidad and Tobago
    -   `TV`—Tuvalu
    -   `TW`—Taiwan
    -   `TZ`—Tanzania, United Republic of
    -   `UA`—Ukraine
    -   `UG`—Uganda
    -   `US`—United States
    -   `UY`—Uruguay
    -   `UZ`—Uzbekistan
    -   `VA`—Holy See (Vatican City State)
    -   `VC`—Saint Vincent and the Grenadines
    -   `VE`—Venezuela, Bolivarian Republic of
    -   `VG`—Virgin Islands, British
    -   `VN`—Vietnam
    -   `VU`—Vanuatu
    -   `WF`—Wallis and Futuna
    -   `WS`—Samoa
    -   `YE`—Yemen
    -   `YT`—Mayotte
    -   `ZA`—South Africa
    -   `ZM`—Zambia
    -   `ZW`—Zimbabwe

### CrbnEmssnScopeAlloc

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The carbon emissions scope allocation record to override default scope assignments for all the fuel types.
-   **Possible values**:

    -   `Scope 1`
    -   `Scope 2`
    -   `Scope 3 Downstream`
    -   `Scope 3 Upstream`
    -   `Scope3BusinessTravel`—Total Scope 3 Business Travel
    -   `TotScp3DnstrmLsdAsset`—Total Scope 3 Downstream Leased Asset
    -   `TotScp3DnstrmTrnspDstr`—Total Scope 3 Downstream Transportation and Distribution
    -   `TotScp3EmpComut`—Total Scope 3 Employee Commuting
    -   `TotScp3UpstrmTrnspDstr`—Total Scope 3 Upstream Transportation and Distribution

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**:

### FleetVehicleType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of fleet vehicle.
-   **Possible values**:

    -   `Electric`
    -   `Hybrid`
    -   `InternalCombustionEngine`—Internal Combustion Engine

### IsCompanyOwnedAsset

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the vehicle is owned by your company (true) or not (false). Vehicle ownership by the company impacts the scope allocation of associated emissions.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### LeaseExpirationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the lease of the vehicle expires.

### LeaseIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique external identifier for the vehicle lease.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the record.

### OtherEmssnFctrId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The other emissions factor set record that’s associated with the vehicle. This is a relationship field.
-   **Relationship Name**: OtherEmssnFctr
-   **Relationship Type**: Lookup
-   **Refers To**: OtherEmssnFctrSet

### OthrLifecyclEmssnFctrSetId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The other lifecycle emission factor set record related to the energy use. This field is a relationship field.
-   **Relationship Name**: OthrLifecyclEmssnFctrSet
-   **Refers To**: OthrLifecyclEmssnFctrSet

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ParentEmissionSourceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The parent asset that stores the aggregated emissions data of all the related assets. This is a relationship field.
-   **Relationship Name**: ParentEmissionSource
-   **Relationship Type**: Lookup
-   **Refers To**: VehicleAssetEmssnSrc

### PostalCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The postal code of this asset.

### State

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The state where this asset is located.

### StreetAddress

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The street address where this asset is located.

### StreetAddress2

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The second line of the street address where this asset is located.

### VehicleIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique external identifier for the vehicle.

### VehicleType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of vehicle. The type of vehicle impacts emission calculations.
-   **Possible values**:

    -   `Company Shuttle`
    -   `Fleet Vehicle`
    -   `Other`
    -   `Private Jet`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [VehicleAssetEmssnSrcChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 63.0)

    - : Change events are available for the object.

- [VehicleAssetEmssnSrcFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [VehicleAssetEmssnSrcHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [VehicleAssetEmssnSrcShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

