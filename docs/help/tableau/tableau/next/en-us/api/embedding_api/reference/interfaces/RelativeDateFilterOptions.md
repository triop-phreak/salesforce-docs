---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ecc742769db78f08c742156dbfd10b3559c20519d2ed3d4c20d1f5bb95c628fe
title: RelativeDateFilterOptions | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/RelativeDateFilterOptions.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/RelativeDateFilterOptions.html
source_site: help.tableau.com
content_type: documentation
content_hash: c3ec62be6c3c9d05a8aa89a02caeeafc3582f0b71968c11df7555c2952ee5a59
description: Documentation for Tableau Embedding API
---
- RelativeDateFilterOptions

# Interface RelativeDateFilterOptions

Options for Relative Date Filter

interface RelativeDateFilterOptions {  
    [anchorDate](#anchordate)?: Date;  
    [periodType](#periodtype): [PeriodType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/PeriodType.html);  
    [rangeN](#rangen)?: number;  
    [rangeType](#rangetype): [DateRangeType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/DateRangeType.html);  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:207

##### Index

### Properties

[anchorDate?](#anchordate) [periodType](#periodtype) [rangeN?](#rangen) [rangeType](#rangetype)

## Properties

### `Optional` `Readonly`anchorDate[](#anchordate)

anchorDate?: Date

#### Returns[](#returns)

the anchor date of the filter

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:211

### `Readonly`periodType[](#periodtype)

periodType: [PeriodType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/PeriodType.html)

#### Returns[](#returns-1)

The date period of the filter (years, months, etc.).

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:216

### `Optional` `Readonly`rangeN[](#rangen)

rangeN?: number

#### Returns[](#returns-2)

When getRange returns LASTN or NEXTN, this is the N value (how many years, months, etc.).

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:226

### `Readonly`rangeType[](#rangetype)

rangeType: [DateRangeType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/DateRangeType.html)

#### Returns[](#returns-3)

The range of the date filter.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:221

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[anchorDate](#anchordate)[periodType](#periodtype)[rangeN](#rangen)[rangeType](#rangetype)