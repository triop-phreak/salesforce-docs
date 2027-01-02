---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7bba4deff235be452d32e2aac966c7f1fe8901f9bdfdc4e6ce4d78f7ed9a0b29
title: RelativeDateFilterOptions | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/RelativeDateFilterOptions.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/RelativeDateFilterOptions.html
source_site: help.tableau.com
content_type: documentation
content_hash: 65d195f5a01a80a8f2a2aa721f59af31594eae90ed2de1af4578e14fed2323bc
description: Documentation for Tableau Embedding API
---
- RelativeDateFilterOptions

# Interface RelativeDateFilterOptions

Options for Relative Date Filter

interface RelativeDateFilterOptions {  
    [anchorDate](#anchordate)?: Date;  
    [periodType](#periodtype): [PeriodType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/PeriodType.html);  
    [rangeN](#rangen)?: number;  
    [rangeType](#rangetype): [DateRangeType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/DateRangeType.html);  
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

periodType: [PeriodType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/PeriodType.html)

#### Returns[](#returns-1)

The date period of the filter (years, months, etc.).

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:216

### `Optional` `Readonly`rangeN[](#rangen)

rangeN?: number

#### Returns[](#returns-2)

When getRange returns LASTN or NEXTN, this is the N value (how many years, months, etc.).

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:226

### `Readonly`rangeType[](#rangetype)

rangeType: [DateRangeType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/DateRangeType.html)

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