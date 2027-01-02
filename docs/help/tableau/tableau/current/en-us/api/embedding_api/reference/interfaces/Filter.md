---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c53d6c9e75214337199853bc163bd96e36dabed0cda73b8f7a7891c7a6e2ce1
title: Filter | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/Filter.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html
source_site: help.tableau.com
content_type: documentation
content_hash: 88cab2b12d6fbb36291628d93ca6e4a0ec245fd5afa270b4f4a17ed557529c3c
description: Documentation for Tableau Embedding API
---
- Filter

# Interface Filter

An abstract base class for all of the filter types.

interface Filter {  
    [fieldId](#fieldid): string;  
    [fieldName](#fieldname): string;  
    [filterType](#filtertype): [FilterType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterType.html);  
    [worksheetName](#worksheetname): string;  
    [getAppliedWorksheetsAsync](#getappliedworksheetsasync-1)(): Promise<string\[\]\>;  
    [getFieldAsync](#getfieldasync-1)(): Promise<[Field](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Field.html)\>;  
    [setAppliedWorksheetsAsync](#setappliedworksheetsasync-1)(applyToWorksheets: string\[\]): Promise<string\[\]\>;  
}

#### Hierarchy ([View Summary](https://help.tableau.com/current/api/embedding_api/en-us/reference/hierarchy.html#Filter))

- Filter
    - [CategoricalFilter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/CategoricalFilter.html)
    - [HierarchicalFilter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/HierarchicalFilter.html)
    - [RangeFilter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/RangeFilter.html)
    - [RelativeDateFilter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/RelativeDateFilter.html)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:16

##### Index

### Methods

[getAppliedWorksheetsAsync](#getappliedworksheetsasync) [getFieldAsync](#getfieldasync) [setAppliedWorksheetsAsync](#setappliedworksheetsasync)

### Properties

[fieldId](#fieldid) [fieldName](#fieldname) [filterType](#filtertype) [worksheetName](#worksheetname)

## Methods

### getAppliedWorksheetsAsync[](#getappliedworksheetsasync)

- getAppliedWorksheetsAsync(): Promise<string\[\]\>[](#getappliedworksheetsasync-1)
    
    #### Returns Promise<string\[\]\>
    
    the list of worksheet names that have the filter applied.
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:49

### getFieldAsync[](#getfieldasync)

- getFieldAsync(): Promise<[Field](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Field.html)\>[](#getfieldasync-1)
    
    #### Returns Promise<[Field](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Field.html)\>
    
    a promise containing the field for the filter.
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:43

### setAppliedWorksheetsAsync[](#setappliedworksheetsasync)

- setAppliedWorksheetsAsync(applyToWorksheets: string\[\]): Promise<string\[\]\>[](#setappliedworksheetsasync-1)
    
    Applies the filter to the specified list of worksheets. If the worksheet(s) do not exist or do not contain the field in their data sources, an exception is thrown.
    
    #### Parameters
    
    - applyToWorksheets: string\[\]
        
        list of worksheets to apply the filter on
    
    #### Returns Promise<string\[\]\>
    
    the list of worksheet names that have the filter applied
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:59

## Properties

### `Readonly`fieldId[](#fieldid)

fieldId: string

#### Returns[](#returns)

The id of the field being filtered.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:37

### `Readonly`fieldName[](#fieldname)

fieldName: string

#### Returns[](#returns-1)

The name of the field being filtered. Note that this is the caption as shown in the UI, and not the actual database field name.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:31

### `Readonly`filterType[](#filtertype)

filterType: [FilterType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterType.html)

#### Returns[](#returns-2)

The type of the filter.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:25

### `Readonly`worksheetName[](#worksheetname)

worksheetName: string

#### Returns[](#returns-3)

The parent worksheet.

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

[fieldId](#fieldid)[fieldName](#fieldname)[filterType](#filtertype)[worksheetName](#worksheetname)