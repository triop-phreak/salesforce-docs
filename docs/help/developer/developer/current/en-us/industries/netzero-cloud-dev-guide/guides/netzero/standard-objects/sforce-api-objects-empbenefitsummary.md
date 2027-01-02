---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfab1a3c02659697d06961439661a7a2a1935b79271f9197d509757addfeaf62
title: EmpBenefitSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-empbenefitsummary.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-empbenefitsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24dc0a2a71ac8800e821728ca3218d4717ed9605eaac72c7bb66535efd718809
products:
  - Net Zero
---

# EmpBenefitSummary

Represents statistics about benefits provided to employees and the usage of benefits. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BenefitUsage

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the benefit that's used by the employee.
-   **Possible values**:

    -   `Entitled`
    -   `Returned`
    -   `Used`

### Country

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the country of the employee for whom the benefits information is provided.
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
    -   `CI`—Côte d'Ivoire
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
    -   `HK`—Hong Kong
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
    -   `PR`—Puerto Rico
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
    -   `XK`—Kosovo
    -   `YE`—Yemen
    -   `YT`—Mayotte
    -   `ZA`—South Africa
    -   `ZM`—Zambia
    -   `ZW`—Zimbabwe

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the employee benefit statistics.

### DisclsReportingPeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique identifier of the reporting period. This field is a relationship field.
-   **Relationship Name**: DisclsReportingPeriod
-   **Relationship Type**: Lookup
-   **Refers To**: DisclsReportingPeriod

### EmployeeBenefitType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of benefit offered by the organization.
-   **Possible values**:

    -   `Disability and Invalidity Coverage`
    -   `Health Care`
    -   `Life Insurance`
    -   `Other`
    -   `Retirement Provision`
    -   `Stock Ownership`
    -   `Bargaining Agreement`
    -   `Workers Representative`
    -   `No Social Protection`
    -   `Health and Safety Management System`
    -   `Family Related Leave (Parental, Maternity, Paternity, Care)`

### EmployeeCount

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of employees receiving the benefit.

### EmployeePercentage

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of employees receiving the benefit.

### EmploymentType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of employment.
-   **Possible values**:

    -   `All`
    -   `Full-Time`
    -   `Full-Time Equivalent`
    -   `Non-Guaranteed Hours`
    -   `Part-Time`
    -   `Permanent`
    -   `Temporary`
    -   `Non-Employee or Self-Employed`
    -   `Provided By Undertakings`

### Gender

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the gender of the employee for whom the benefits information is provided.
-   **Possible values**:

    -   `Female`
    -   `Male`
    -   `Non-Binary`
    -   `Not Disclosed`
    -   `Other`

### IsEmployeeEligible

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the employee is eligible for the benefit (`true`) or not (`false`).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PercentageCalcType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of calculation used to determine the percentage of employees who received the benefit.
-   **Possible values**:

    -   `Retention`
    -   `Return to Work`

### PrimaryLocation

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The primary location from where the organization operates.

### SubsidiaryAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account that's identified as a subsidiary company. This field is a relationship field.
-   **Relationship Name**: SubsidiaryAccount
-   **Relationship Type**: Lookup
-   **Refers To**: Account

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [EmpBenefitSummaryChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 63.0)

    - : Change events are available for the object.

- [EmpBenefitSummaryFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [EmpBenefitSummaryHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [EmpBenefitSummaryShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

