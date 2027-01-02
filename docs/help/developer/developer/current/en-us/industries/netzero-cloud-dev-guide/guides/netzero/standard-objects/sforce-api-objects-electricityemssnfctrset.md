---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af8c99e69748c699a964caf06257f05888c2c82782411e3f528b82261b258e1f
title: ElectricityEmssnFctrSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-electricityemssnfctrset.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-electricityemssnfctrset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc0322d793dddb943874d2f92dfa5185c81d1f838d18d044fcfec7b045d9685f
products:
  - Net Zero
---

# ElectricityEmssnFctrSet

Represents the factors that are used to convert electricity usage into CO₂e, CO₂, CH₄, and N₂O values. This record holds data on the breakdown of sources of electricity by fuel type (grid mixes). This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Ch4EmissionRate

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The CH4 emissions rate. This field is informational only and doesn’t impact the carbon dioxide equivalent calculations.

### Ch4EmissionRateInTgwh

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The CH4 emissions rate in tonnes per gigawatt hour. This field is informational only and doesn’t impact the carbon dioxide equivalent calculations.

### Ch4EmissionRateUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for the CH4 output emission rate.
-   **Default value**: `KG_PER_KWH`
-   **Possible values**:

    -   `G_PER_KWH`—g/kWh
    -   `KG_PER_KWH`—kg/kWh
    -   `KG_PER_MWH`—kg/MWh
    -   `LBS_PER_GWH`—lbs/GWh
    -   `LBS_PER_MWH`—lbs/MWh
    -   `TONNES_PER_KWH`—tonnes/kWh
    -   `TONNES_PER_MWH`—tonnes/MWh

### City

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The city for which this electricity emissions factor set is valid.

### Co2EmissionRate

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The CO2 emissions rate. This field is informational only and doesn’t impact the carbon dioxide equivalent calculations.

### Co2EmissionRateInTmwh

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The CO2 emissions rate in tonnes per megawatt-hour. This field is informational only and doesn’t impact the carbon dioxide equivalent calculations.

### Co2EmissionRateUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for the CO2 output emission rate.
-   **Default value**: `KG_PER_KWH`
-   **Possible values**:

    -   `G_PER_KWH`—g/kWh
    -   `KG_PER_KWH`—kg/kWh
    -   `KG_PER_MWH`—kg/MWh
    -   `LBS_PER_GWH`—lbs/GWh
    -   `LBS_PER_MWH`—lbs/MWh
    -   `TONNES_PER_KWH`—tonnes/kWh
    -   `TONNES_PER_MWH`—tonnes/MWh

### Co2eEmissionRate

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total annual CO2 equivalent output emission rate for a grid subregion that’s calculated using the location-based method. This value will override the value calculated by using CO2, CH4, and N2O factors.

### Co2eEmissionRateInTmwh

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total annual CO2 equivalent output emission rate in tonnes per megawatt-hour.

### Co2eEmissionRateUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for the total CO2 equivalent output emission rate.
-   **Default value**: `KG_PER_KWH`
-   **Possible values**:

    -   `G_PER_KWH`—g/kWh
    -   `KG_PER_KWH`—kg/kWh
    -   `KG_PER_MWH`—kg/MWh
    -   `LBS_PER_GWH`—lbs/GWh
    -   `LBS_PER_MWH`—lbs/MWh
    -   `TONNES_PER_KWH`—tonnes/kWh
    -   `TONNES_PER_MWH`—tonnes/MWh

### Country

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The country for which this electricity emissions factor set is valid.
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

### EmissionFactorDataSource

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The source of the emissions factor reference data.

### EmissionFactorUpdateYear

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The year in which this reference data for the emissions factor was most recently updated.
-   **Possible values**:

    -   `2000`
    -   `2001`
    -   `2002`
    -   `2003`
    -   `2004`
    -   `2005`
    -   `2006`
    -   `2007`
    -   `2008`
    -   `2009`
    -   `2010`
    -   `2011`
    -   `2012`
    -   `2013`
    -   `2014`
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

### EmissionsFactorType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Indicates if this Electricity Emissions Factor is Location-based, Market-Based, or both.
-   **Default value**: `LocationAndMarketBased`
-   **Possible values**:

    -   `LocationAndMarketBased`—Location and Market-Based
    -   `LocationBased`—Location-Based
    -   `MarketBased`—Market-Based

### ExternalIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: External Id of this emissions factor

### GenlConversionFctrRevisionDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the electricity grid reference data for the emissions factors record is revised by the publishing authority.

### GridSubregion

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The electricity grid subregion for which this electricity emissions factor set is valid.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### LocBasedGeothermalMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from geothermal source based on the region's grid mix data from governmental or non-governmental organizations.

### LocBasedOtherFossilFuelMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from other fossil fuels based on the region's grid mix data from governmental or non-governmental organizations.

### LocBasedRenewableEnergyPct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage of electricity generated from renewable resources such as biomass, geothermal, solar, wind, and hydroelectricity that's calculated based on the location-based data.

### LocBsdRenewableEnrgyNonHydro

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage of electricity generated from renewable resources such as biomass, geothermal, solar, and wind that's calculated based on the location-based data.

### LocationBasedBiomassMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from biomass based on the region's grid mix data from governmental or non-governmental organizations.

### LocationBasedCoalMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from coal based on the region's grid mix data from governmental or non-governmental organizations.

### LocationBasedGasMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from gas based on the region's grid mix data from governmental or non-governmental organizations.

### LocationBasedHydroMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from hydroelectric power source based on the region's grid mix data from governmental or non-governmental organizations.

### LocationBasedMixPct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage of electricity generated from all sources based on the region's grid mix data from governmental or non-governmental organizations.

### LocationBasedNuclearMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from nuclear power source based on the region's grid mix data from governmental or non-governmental organizations.

### LocationBasedOilMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from oil based on the region's grid mix data from governmental or non-governmental organizations.

### LocationBasedOtherFuelMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from other fuels based on the region's grid mix data from governmental or non-governmental organizations.

### LocationBasedSolarMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from solar photovoltaic cells based on the region's grid mix data from governmental or non-governmental organizations.

### LocationBasedWindMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from wind based on the region's grid mix data from governmental or non-governmental organizations.

### MarketBasedBiomassMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from biomass based on the grid mix data from the electricity supplier.

### MarketBasedCoalMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from coal based on the grid mix data from the electricity supplier.

### MarketBasedGasMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from gas based on the grid mix data from the electricity supplier.

### MarketBasedHydroMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from hydroelectric power source based on the grid mix data from the electricity supplier.

### MarketBasedMixPct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage of electricity generated from all sources based on the grid mix data from the electricity supplier.

### MarketBasedNuclearMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from nuclear power source based on the grid mix data from the electricity supplier.

### MarketBasedOilMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from oil based on the grid mix data from the electricity supplier.

### MarketBasedOtherFuelMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from other fuels based on the grid mix data from the electricity supplier.

### MarketBasedSolarMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from solar photovoltaic cells based on the grid mix data from the electricity supplier.

### MarketBasedWindMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from wind based on the grid mix data from the electricity supplier.

### MktBasedGeothermalMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from geothermal power source based on the grid mix data from the electricity supplier.

### MktBasedOtherFossilFuelMixPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of electricity generated from other fossil fuels based on the grid mix data from the electricity supplier.

### MktBasedRenewableEnergyPct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage of electricity generated from renewable resources such as biomass, geothermal, solar, wind, and hydroelectricity that's calculated based on the market-based data.

### MktBsdCh4EmssnRate

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The rate of market-based CH4 emissions. This field is informational only and doesn’t impact the carbon dioxide equivalent calculations.

### MktBsdCh4EmssnRateUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the unit of measure for the rate of market-based CH4 emissions output.
-   **Default value**: `KG_PER_KWH`
-   **Possible values**:

    -   `G_PER_KWH`—g/kWh
    -   `KG_PER_KWH`—kg/kWh
    -   `KG_PER_MWH`—kg/MWh
    -   `LBS_PER_GWH`—lbs/GWh
    -   `LBS_PER_MWH`—lbs/MWh
    -   `TONNES_PER_KWH`—tonnes/kWh
    -   `TONNES_PER_MWH`—tonnes/MWh

### MktBsdCh4EmssnRtInTgwh

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The rate of market-based CH4 emissions in tonnes per gigawatt hour. This field is informational only and doesn’t impact the carbon dioxide equivalent calculations.

### MktBsdCo2EmssnRate

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The rate of market-based CO2 emissions. This field is informational only and doesn’t impact the carbon dioxide equivalent calculations.

### MktBsdCo2EmssnRateUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the unit of measure for the rate of market-based CO2 emissions output.
-   **Default value**: `KG_PER_KWH`
-   **Possible values**:

    -   `G_PER_KWH`—g/kWh
    -   `KG_PER_KWH`—kg/kWh
    -   `KG_PER_MWH`—kg/MWh
    -   `LBS_PER_GWH`—lbs/GWh
    -   `LBS_PER_MWH`—lbs/MWh
    -   `TONNES_PER_KWH`—tonnes/kWh
    -   `TONNES_PER_MWH`—tonnes/MWh

### MktBsdCo2EmssnRtInTmwh

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The rate of market-based CO2 emissions in tonnes per megawatt hour. This field is informational only and doesn’t impact the carbon dioxide equivalent calculations.

### MktBsdCo2eEmissionRate

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The annual carbon dioxide equivalent output emission rate that's calculated based on the market-based data of the electricity grid subregion.

### MktBsdCo2eEmissionRateInTmwh

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The annual carbon dioxide equivalent output emission rate that's calculated based on the market-based data.

### MktBsdCo2eEmissionRateUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for the carbon dioxide equivalent market-based output emission rate.
-   **Default value**: `KG_PER_KWH`
-   **Possible values**:

    -   `G_PER_KWH`—g/kWh
    -   `KG_PER_KWH`—kg/kWh
    -   `KG_PER_MWH`—kg/MWh
    -   `LBS_PER_GWH`—lbs/GWh
    -   `LBS_PER_MWH`—lbs/MWh
    -   `TONNES_PER_KWH`—tonnes/kWh
    -   `TONNES_PER_MWH`—tonnes/MWh

### MktBsdDataSrcType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of data source of the market-based conversion factor for the electricity emissions factor.
-   **Possible values**:

    -   `ContractsForElectricityPurchase`—Contracts for Electricity Purchase
    -   `EnergyAttributeCertificate`—Energy Attribute Certificate
    -   `ResidualMixData`—Residual Mix Data
    -   `SupplierOrUtilityEmissionRates`—Supplier or Utility Emission Rates

### MktBsdElectrSupplierId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The supplier of electricity associated with this electricity emissions factor. This field is a relationship field.
-   **Relationship Name**: MktBsdElectrSupplier
-   **Relationship Type**: Lookup
-   **Refers To**: Supplier

### MktBsdN2oEmssnRate

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The rate of market-based N2O emissions. This field is informational only and doesn’t impact the carbon dioxide equivalent calculations.

### MktBsdN2oEmssnRateUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the unit of measure for the rate of market-based N2O emissions output.
-   **Default value**: `KG_PER_KWH`
-   **Possible values**:

    -   `G_PER_KWH`—g/kWh
    -   `KG_PER_KWH`—kg/kWh
    -   `KG_PER_MWH`—kg/MWh
    -   `LBS_PER_GWH`—lbs/GWh
    -   `LBS_PER_MWH`—lbs/MWh
    -   `TONNES_PER_KWH`—tonnes/kWh
    -   `TONNES_PER_MWH`—tonnes/MWh

### MktBsdN2oEmssnRtInTgwh

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The rate of market-based N2O emissions in tonnes per gigawatt hour. This field is informational only and doesn’t impact the carbon dioxide equivalent calculations.

### MktBsdRenewableEnrgyNonHydro

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage of electricity generated from renewable resources such as biomass, geothermal, solar, and wind that's calculated based on the market-based data.

### N2oEmissionRate

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The N2O emissions rate. This field is informational only and doesn’t impact the carbon dioxide equivalent calculations.

### N2oEmissionRateInTgwh

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The N2O emissions rate in tonnes per gigawatt hour. This field is informational only and doesn’t impact the carbon dioxide equivalent calculations.

### N2oEmissionRateUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for the N2O output emission rate.
-   **Default value**: `KG_PER_KWH`
-   **Possible values**:

    -   `G_PER_KWH`—g/kWh
    -   `KG_PER_KWH`—kg/kWh
    -   `KG_PER_MWH`—kg/MWh
    -   `LBS_PER_GWH`—lbs/GWh
    -   `LBS_PER_MWH`—lbs/MWh
    -   `TONNES_PER_KWH`—tonnes/kWh
    -   `TONNES_PER_MWH`—tonnes/MWh

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the record.

### OtherEmssnFctrId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The other emissions factor set record containing global warming potential values for CH4 and N2O. This is a relationship field.
-   **Relationship Name**: OtherEmssnFctr
-   **Relationship Type**: Lookup
-   **Refers To**: OtherEmssnFctrSet

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PostalCodeSet

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The valid postal codes for this electricity emissions factor set.

### ReferenceDataLoadLogId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The reference data load log record that's associated with the emissions factor. This field is a relationship field.
-   **Relationship Name**: ReferenceDataLoadLog
-   **Relationship Type**: Lookup
-   **Refers To**: ReferenceDataLoadLog

### ShouldLockDtastUpdtForRec

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the emissions factor record can be locked from dataset updates.
-   **Default value**: `false`

### State

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The state for which this electricity emissions factor set is valid.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [ElectricityEmssnFctrSetFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ElectricityEmssnFctrSetHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [ElectricityEmssnFctrSetShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

