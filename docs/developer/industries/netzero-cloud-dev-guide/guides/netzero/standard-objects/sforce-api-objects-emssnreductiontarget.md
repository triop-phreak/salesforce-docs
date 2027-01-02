---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59203477d51105c05682634fe585e168005a3e0f83eb377a171248f2933f518c
title: EmssnReductionTarget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-emssnreductiontarget.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-emssnreductiontarget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76ab8a60859cb968c3f36efad909805992850784f20e7654a41af626e5de367d
products:
  - Net Zero
---

# EmssnReductionTarget

Represents information about the science-based or non-science-based target set by a company to fulfill its emissions reduction commitment. This target indicates the company’s emissions reduction goal. A company’s emissions reduction goal could be to reduce carbon emissions or increase renewable energy for reaching a target metric tonnes of CO2e (tCO2e) within a specific timeframe. This object is available in API version 54.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Special Access Rules

## Fields

### AbsoluteContractionPercentage

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The percentage of annual contraction when using the SBTI's absolute contraction method of target-setting. 2.5% annual linear reduction is recommended for SBTi WB2C targets and 4.2% annual linear reduction is recommended for SBTi 1.5C targets.
-   **Possible values**:

    -   `2.5PERCENTANNUALREDUCTION`—2.5% Annual Linear Reduction
    -   `4.2PERCENTANNUALREDUCTION`—4.2% Annual Linear Reduction
    -   `CUSTOM`—Custom

### ActivityUnit

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The unit used for measuring the base year activity and target year activity.
-   **Possible values**:

    -   `DOLLAR_VALUE_ADDED`—Dollar Value Added
    -   `MEGAWATT_HOUR_OF_ELECTRICITY`—Megawatt-hour of Electricity
    -   `REVENUE_PASSENGER_KILOMETER`—Revenue Passenger Kilometer
    -   `SQUARE_METER`—Square Meter
    -   `TONS_OF_ALUMINUM`—Tons of Aluminum
    -   `TONS_OF_CEMENT`—Tons of Cement
    -   `TONS_OF_PAPER_AND_CARDBOARD`—Tons of Paper and Cardboard
    -   `TONS_OF_STEEL`—Tons of Steel

### AnnualEmissionsInventoryId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The base year’s annual emissions inventory record that’s related to the emission reduction target record. This is a relationship field.
-   **Relationship Name**: AnnualEmissionsInventory
-   **Relationship Type**: Lookup
-   **Refers To**: AnnualEmssnInventory

### BaseYear

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The year of the related annual emissions inventory record.

### BaseYearActivity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The amount of activity in the base year that’s used to calculate emission reduction using the economic intensity or sectoral decarbonization methods.

### BaseYearEmissionIntensity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The level of emissions per unit of economic activity in the base year. This value is usually the dollar value added or the unit of production in the base year that’s derived from the related annual emissions inventory record.

### BaseYearEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The base year’s emissions value in the related annual emissions inventory record.

### BusinessLine

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The line of business for which the emissions reduction target is being set when the selected target level is Business Line.

### BusinessRegion

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The business region for which the emissions reduction target is being set when the selected target level is Business Region.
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
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The category of the emissions reduction target.
-   **Possible values**:

    -   `OTHER`—Other
    -   `SCIENCEBASED`—Science-Based

### Country

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The country for which the emissions reduction target is being set when the selected target level is Country.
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

### CustomAbsoluteContractionPct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The custom percentage of annual emission contraction when using the SBTI's absolute contraction method of target-setting.

### CustomTargetSettingMethod

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The method used for setting the target when target setting method is Custom.

### CustomTargetType

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The type of emissions reduction target when the target type is Custom.

### Description

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The description of the emissions reduction target record.

### EmissionsActivityId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The emissions activity record that’s related to the emissions reduction target record. This is a relationship field.
-   **Relationship Name**: EmissionsActivity
-   **Relationship Type**: Lookup
-   **Refers To**: EmissionsActivity

### EmssnRdctnCommitmentId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The emissions-reduction commitment record for which target is being set. This is a relationship field.
-   **Relationship Name**: EmssnRdctnCommitment
-   **Relationship Type**: Lookup
-   **Refers To**: EmssnRdctnCommitment

### IsLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates if the record is locked or not.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Level

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The level at which the emissions reduction target is being set.
-   **Possible values**:

    -   `BUSINESSLINE`—Business Line
    -   `BUSINESSREGION`—Business Region
    -   `COMPANY`—Company
    -   `COUNTRY`—Country

### MayEdit

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates if the record can be edited or not.
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: The name of the emissions reduction target record.

### OtherTargetKpi

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The key performance indicator (KPI) of targets when the target setting method is Other.
-   **Possible values**:

    -   `Renewable Energy Electricity Percentage`
    -   `Supplier Engagement Percentage`

### OtherTargetKpiChangePercentage

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The targeted percentage of change in the key performance indicators (KPI) from the base year to the target year.

### OtherTargetKpiInBaseYear

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The key performance indicator (KPI) of targets in the base year when the target setting method is Other.

### OtherTargetKpiInTargetYear

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The key performance indicator (KPI) of targets in the target year when the target setting method is Other.

### OwnerId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The ID of the user who owns this record. This is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### TargetEmissionsCalculator

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The application that’s used to calculate the emissions target.
-   **Possible values**:

    -   `OTHER`—Other
    -   `SBTITOOL`—SBTi Tool
    -   `SUSTAINABILITYCLOUD`—Salesforce Net Zero Cloud

### TargetEmssnChangePercentage

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The targeted percentage of change in emissions from the base year to the target year.

### TargetEmssnIntensityChangePct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The targeted percentage of change in emissions intensity from the base year to the target year.

### TargetSettingMethod

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The method used for setting the target.
-   **Possible values**:

    -   `ABSOLUTECONTRACTION`—Absolute Contraction
    -   `CUSTOM`—Custom
    -   `ECONOMICINTENSITY`—Economic Intensity
    -   `PHYSICALINTENSITY`—Physical Intensity
    -   `SECTORALDECARBONIZATION`—Sectoral Decarbonization

### TargetType

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: The type of emissions reduction target.
-   **Possible values**:

    -   `CUSTOM`—Custom
    -   `EMISSIONREDUCTIONTARGET`—Emission Reduction Target
    -   `NETZEROEMISSIONSTARGET`—Net Zero Emissions Target
    -   `RENEWABLEENERGYTARGET`—Renewable Energy Target
    -   `SUPPLIERENGAGEMENTTARGET`—Supplier Engagement Target

### TargetYear

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: The year for which the emissions reduction target is set. The target year is determined by adding the number of years for which the target is set to the base year.
-   **Possible values**:

    -   `2015`
    -   `2016`
    -   `2017`
    -   `2018`
    -   `2019`
    -   `2020`
    -   `2021`
    -   `2022`
    -   `2023`
    -   `2024`
    -   `2025`
    -   `2026`
    -   `2027`
    -   `2028`
    -   `2029`
    -   `2030`
    -   `2031`
    -   `2032`
    -   `2033`
    -   `2034`
    -   `2035`
    -   `2036`
    -   `2037`
    -   `2038`
    -   `2039`
    -   `2040`
    -   `2041`
    -   `2042`
    -   `2043`
    -   `2044`
    -   `2045`
    -   `2046`
    -   `2047`
    -   `2048`
    -   `2049`
    -   `2050`
    -   `2051`
    -   `2052`
    -   `2053`
    -   `2054`
    -   `2055`
    -   `2056`
    -   `2057`
    -   `2058`
    -   `2059`
    -   `2060`

### TargetYearActivity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The amount of activity in the target year that’s used to calculate emission reduction using economic intensity or sectoral decarbonization methods.

### TargetYearEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The emissions targeted for in the target year.

### TargetYearEmissionsIntensity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The level of emissions per unit of economic activity in the target year. This value is usually the dollar value added or the unit of production in the target year.

### TargetYearOutputCalcType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The measure that’s used to calculate the company’s output in the target year when the selected target setting method is Economic Intensity or Sectoral Decarbonization. The output can be calculated by aligning the company’s growth with its market sector or based on the company's projected activity growth in the target year.
-   **Possible values**:

    -   `FIXEDMARKETSHARE`—Fixed Market Share
    -   `TARGETMARKETSHARE`—Target Market Share

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [EmssnReductionTargetFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [EmssnReductionTargetHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [EmssnReductionTargetShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

