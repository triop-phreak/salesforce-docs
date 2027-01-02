---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4d3dbe6ed6b6aad1829d129518ca9199478fc2539178bb3ef6d06b4c98e063a
title: RelativeDateFilter | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/RelativeDateFilter.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/RelativeDateFilter.html
source_site: help.tableau.com
content_type: documentation
content_hash: f9f81f9b287cf9c34e0ae613b9d6ea7c0da56f5482d1e00b42d076eb514b72fa
description: Documentation for Tableau Embedding API
---
- RelativeDateFilter

# Interface RelativeDateFilter

An abstract base class for all of the filter types.

interface RelativeDateFilter {  
    [anchorDate](#anchordate): [DataValue](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/DataValue.html);  
    [fieldId](#fieldid): string;  
    [fieldName](#fieldname): string;  
    [filterType](#filtertype): [FilterType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/FilterType.html);  
    [periodType](#periodtype): [PeriodType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/PeriodType.html);  
    [rangeN](#rangen): number;  
    [rangeType](#rangetype): [DateRangeType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/DateRangeType.html);  
    [worksheetName](#worksheetname): string;  
    [getAppliedWorksheetsAsync](#getappliedworksheetsasync-1)(): Promise<string\[\]\>;  
    [getFieldAsync](#getfieldasync-1)(): Promise<[Field](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Field.html)\>;  
    [setAppliedWorksheetsAsync](#setappliedworksheetsasync-1)(applyToWorksheets: string\[\]): Promise<string\[\]\>;  
}

#### Hierarchy ([View Summary](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/hierarchy.html#RelativeDateFilter))

- [Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html)
    - RelativeDateFilter

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:160

##### Index

### Methods

[getAppliedWorksheetsAsync](#getappliedworksheetsasync) [getFieldAsync](#getfieldasync) [setAppliedWorksheetsAsync](#setappliedworksheetsasync)

### Properties

[anchorDate](#anchordate) [fieldId](#fieldid) [fieldName](#fieldname) [filterType](#filtertype) [periodType](#periodtype) [rangeN](#rangen) [rangeType](#rangetype) [worksheetName](#worksheetname)

## Methods

### getAppliedWorksheetsAsync[](#getappliedworksheetsasync)

- getAppliedWorksheetsAsync(): Promise<string\[\]\>[](#getappliedworksheetsasync-1)
    
    #### Returns Promise<string\[\]\>
    
    the list of worksheet names that have the filter applied.
    
    Inherited from [Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html).[getAppliedWorksheetsAsync](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html#getappliedworksheetsasync)
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:49

### getFieldAsync[](#getfieldasync)

- getFieldAsync(): Promise<[Field](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Field.html)\>[](#getfieldasync-1)
    
    #### Returns Promise<[Field](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Field.html)\>
    
    a promise containing the field for the filter.
    
    Inherited from [Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html).[getFieldAsync](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html#getfieldasync)
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:43

### setAppliedWorksheetsAsync[](#setappliedworksheetsasync)

- setAppliedWorksheetsAsync(applyToWorksheets: string\[\]): Promise<string\[\]\>[](#setappliedworksheetsasync-1)
    
    Applies the filter to the specified list of worksheets. If the worksheet(s) do not exist or do not contain the field in their data sources, an exception is thrown.
    
    #### Parameters
    
    - applyToWorksheets: string\[\]
        
        list of worksheets to apply the filter on
    
    #### Returns Promise<string\[\]\>
    
    the list of worksheet names that have the filter applied
    
    Inherited from [Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html).[setAppliedWorksheetsAsync](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html#setappliedworksheetsasync)
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:59

## Properties

### `Readonly`anchorDate[](#anchordate)

anchorDate: [DataValue](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/DataValue.html)

#### Returns[](#returns)

the anchor date of the filter

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:164

### `Readonly`fieldId[](#fieldid)

fieldId: string

#### Returns[](#returns-1)

The id of the field being filtered.

Inherited from [Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html).[fieldId](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html#fieldid)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:37

### `Readonly`fieldName[](#fieldname)

fieldName: string

#### Returns[](#returns-2)

The name of the field being filtered. Note that this is the caption as shown in the UI, and not the actual database field name.

Inherited from [Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html).[fieldName](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html#fieldname)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:31

### `Readonly`filterType[](#filtertype)

filterType: [FilterType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/FilterType.html)

#### Returns[](#returns-3)

The type of the filter.

Inherited from [Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html).[filterType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html#filtertype)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:25

### `Readonly`periodType[](#periodtype)

periodType: [PeriodType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/PeriodType.html)

#### Returns[](#returns-4)

The date period of the filter.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:169

### `Readonly`rangeN[](#rangen)

rangeN: number

#### Returns[](#returns-5)

When getRange returns LASTN or NEXTN, this is the N value (how many years, months, etc.).

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:179

### `Readonly`rangeType[](#rangetype)

rangeType: [DateRangeType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/DateRangeType.html)

#### Returns[](#returns-6)

The range of the date filter (years, months, etc.).

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:174

### `Readonly`worksheetName[](#worksheetname)

worksheetName: string

#### Returns[](#returns-7)

The parent worksheet.

Inherited from [Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html).[worksheetName](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html#worksheetname)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:20

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Methods

[getAppliedWorksheetsAsync](#getappliedworksheetsasync)[getFieldAsync](#getfieldasync)[setAppliedWorksheetsAsync](#setappliedworksheetsasync)

Properties

[anchorDate](#anchordate)[fieldId](#fieldid)[fieldName](#fieldname)[filterType](#filtertype)[periodType](#periodtype)[rangeN](#rangen)[rangeType](#rangetype)[worksheetName](#worksheetname)