---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 314b2ccef210b555718f291786d38c6ef69241978bd319680d0ed725e31eabee
title: Program
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/field-on-standard-objects/netzero-sforce-api-objects-program.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-sforce-api-objects-program.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 267cbca9f07da90e429ed5c67e50d5bd1de69a8b8608564b048c1fe3735ffadd
products:
  - Net Zero
---

# Program

Represents information about the enrollment and disbursement of benefits in a program. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActualCost

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The actual cost of the program.

### BusinessRegion

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The business region where the program is running.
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

### Category

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The program category.
-   **Possible values**:

    -   `EnvSocGvnc`—Environmental, Social, and Governance (ESG)
    -   `Other`

### City

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The city where the program is running.

### Country

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The country where the program is running.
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

### CurrencyCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The currency in which the cost was incurred.
-   **Default value**: `USD`
-   **Possible values**:

    -   `AED`
    -   `AFN`
    -   `ALL`
    -   `AMD`
    -   `ANG`
    -   `AOA`
    -   `ARS`
    -   `AUD`
    -   `AWG`
    -   `AZN`
    -   `BAM`
    -   `BBD`
    -   `BDT`
    -   `BGN`
    -   `BHD`
    -   `BIF`
    -   `BMD`
    -   `BND`
    -   `BOB`
    -   `BRL`
    -   `BSD`
    -   `BTN`
    -   `BWP`
    -   `BYN`
    -   `BZD`
    -   `CAD`
    -   `CDF`
    -   `CHF`
    -   `CLP`
    -   `CNY`
    -   `COP`
    -   `CRC`
    -   `CSD`
    -   `CUP`
    -   `CVE`
    -   `CZK`
    -   `DJF`
    -   `DKK`
    -   `DOP`
    -   `DZD`
    -   `EGP`
    -   `ERN`
    -   `ETB`
    -   `EUR`
    -   `FJD`
    -   `FKP`
    -   `GBP`
    -   `GEL`
    -   `GHS`
    -   `GIP`
    -   `GMD`
    -   `GNF`
    -   `GTQ`
    -   `GYD`
    -   `HKD`
    -   `HNL`
    -   `HRK`
    -   `HTG`
    -   `HUF`
    -   `IDR`
    -   `ILS`
    -   `INR`
    -   `IQD`
    -   `IRR`
    -   `ISK`
    -   `JMD`
    -   `JOD`
    -   `JPY`
    -   `KES`
    -   `KGS`
    -   `KHR`
    -   `KMF`
    -   `KPW`
    -   `KRW`
    -   `KWD`
    -   `KYD`
    -   `KZT`
    -   `LAK`
    -   `LBP`
    -   `LKR`
    -   `LRD`
    -   `LYD`
    -   `MAD`
    -   `MDL`
    -   `MGA`
    -   `MKD`
    -   `MMK`
    -   `MOP`
    -   `MRU`
    -   `MUR`
    -   `MWK`
    -   `MXN`
    -   `MYR`
    -   `MZN`
    -   `NAD`
    -   `NGN`
    -   `NIO`
    -   `NOK`
    -   `NPR`
    -   `NZD`
    -   `OMR`
    -   `PAB`
    -   `PEN`
    -   `PGK`
    -   `PHP`
    -   `PKR`
    -   `PLN`
    -   `PYG`
    -   `QAR`
    -   `RON`
    -   `RSD`
    -   `RUB`
    -   `RWF`
    -   `SAR`
    -   `SBD`
    -   `SCR`
    -   `SDG`
    -   `SEK`
    -   `SGD`
    -   `SHP`
    -   `SLL`
    -   `SOS`
    -   `SRD`
    -   `STN`
    -   `SYP`
    -   `SZL`
    -   `THB`
    -   `TJS`
    -   `TND`
    -   `TOP`
    -   `TRY`
    -   `TTD`
    -   `TWD`
    -   `TZS`
    -   `UAH`
    -   `UGX`
    -   `USD`
    -   `UYU`
    -   `UZS`
    -   `VES`
    -   `VND`
    -   `VUV`
    -   `WST`
    -   `XAF`
    -   `XCD`
    -   `XOF`
    -   `XPF`
    -   `YER`
    -   `ZAR`

### CustomSustnProgramType

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the user-specified program type.

### EmissionsActivityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The emissions activity impacted by the program. This field is a relationship field.
-   **Relationship Name**: EmissionsActivity
-   **Relationship Type**: Lookup
-   **Refers To**: EmissionsActivity

### EstimatedCost

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The estimated cost of the program.

### SustainabilityProgramType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The type of environmental, social and governance (ESG) program.
-   **Possible values**:

    -   `CoPlcyOrBhvrlChg`—Company Policy or Behavioral Change
    -   `EnrgyEfcyInBld`—Energy Efficiency in Buildings
    -   `EnrgyEfcyInProdtPrcs`—Energy Efficiency in Production Processes
    -   `FugitiveEmssnRduc`—Fugitive Emissions Reductions
    -   `LowCrbnEnrgyCnsmp`—Low-Carbon Energy Consumption
    -   `LowCrbnEnrgyGnrn`—Low-Carbon Energy Generation
    -   `NonEnrgyIdstProcEmssnRduc`—Non-Energy Industrial Process Emissions Reductions
    -   `Other`
    -   `Trnsp`—Transportation
    -   `WstRdctnAndMtrlCirc`—Waste Reduction and Material Circularity

For more information, see [Program in Nonprofit Cloud](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/sforce_api_objects_program.htm).

